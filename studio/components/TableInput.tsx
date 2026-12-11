import React, { useState } from 'react';
import { set } from 'sanity';
import {
  Card,
  Stack,
  Flex,
  Box,
  Text,
  TextInput,
  TextArea,
  Button,
  Badge,
} from '@sanity/ui';
import {
  AddIcon,
  TrashIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ClipboardIcon,
  CheckmarkIcon,
  CloseIcon,
} from '@sanity/icons';

interface TableRow {
  _key: string;
  _type?: string;
  cells?: string[];
}

interface CustomTableValue {
  _key?: string;
  _type?: string;
  caption?: string;
  headers?: string[];
  rows?: TableRow[];
}

function makeKey(): string {
  return Math.random().toString(36).substring(2, 11);
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parsePastedTable(raw: string): { headers: string[]; rows: string[][] } | null {
  const lines = raw
    .split(/\r?\n/)
    .map((l) => l.trimEnd())
    .filter((l) => l.trim().length > 0);

  if (lines.length === 0) return null;

  // Detect Markdown table
  const isMarkdown = lines[0].includes('|');
  let parsedRows: string[][];

  if (isMarkdown) {
    parsedRows = lines
      .filter((line) => !/^\|?[\s:-]+\|[\s|:-]*$/.test(line.trim()))
      .map((line) => {
        const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
        return trimmed.split('|').map((c) => c.trim());
      });
  } else if (lines.some((l) => l.includes('\t'))) {
    // Excel / Google Sheets TSV
    parsedRows = lines.map((line) => line.split('\t').map((c) => c.trim()));
  } else {
    // CSV fallback
    parsedRows = lines.map((line) => parseCsvLine(line));
  }

  if (parsedRows.length === 0) return null;

  const maxCols = Math.max(...parsedRows.map((r) => r.length), 1);
  const normalize = (arr: string[]) =>
    Array.from({ length: maxCols }, (_, i) => arr[i] ?? '');

  const headers = normalize(parsedRows[0]);
  const rows = parsedRows.slice(1).map(normalize);

  return { headers, rows };
}

export function TableInput(props: any) {
  const { value, onChange } = props;
  const val: CustomTableValue = value || {};

  const headers: string[] = Array.isArray(val.headers) ? val.headers : [];
  const rows: TableRow[] = Array.isArray(val.rows) ? val.rows : [];
  const colCount = Math.max(
    headers.length,
    ...rows.map((r) => (Array.isArray(r.cells) ? r.cells.length : 0)),
    0
  );

  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pasteText, setPasteText] = useState('');
  const [pasteError, setPasteError] = useState<string | null>(null);

  const commit = (patch: Partial<CustomTableValue>) => {
    onChange(
      set({
        ...val,
        ...patch,
      })
    );
  };

  const normalizeRows = (targetRows: TableRow[], cols: number): TableRow[] =>
    targetRows.map((row) => {
      const cells = Array.isArray(row.cells) ? [...row.cells] : [];
      return {
        _key: row._key || makeKey(),
        ...(row._type ? { _type: row._type } : {}),
        cells: Array.from({ length: cols }, (_, i) => cells[i] ?? ''),
      };
    });

  const handleInitPreset = (cols: number, rowCount: number) => {
    const nextHeaders = Array.from({ length: cols }, (_, i) => `Column ${i + 1}`);
    const nextRows: TableRow[] = Array.from({ length: rowCount }, () => ({
      _key: makeKey(),
      cells: Array.from({ length: cols }, () => ''),
    }));
    commit({ headers: nextHeaders, rows: nextRows });
  };

  const handleHeaderChange = (colIdx: number, nextText: string) => {
    const nextHeaders = Array.from({ length: colCount }, (_, i) =>
      i === colIdx ? nextText : headers[i] ?? ''
    );
    commit({ headers: nextHeaders });
  };

  const handleCellChange = (rowIdx: number, colIdx: number, nextText: string) => {
    const nextRows = normalizeRows(rows, colCount).map((row, rIdx) => {
      if (rIdx !== rowIdx) return row;
      const nextCells = [...(row.cells || [])];
      nextCells[colIdx] = nextText;
      return { ...row, cells: nextCells };
    });
    commit({ rows: nextRows });
  };

  const handleAddColumn = () => {
    const nextCols = colCount + 1;
    const nextHeaders = [
      ...Array.from({ length: colCount }, (_, i) => headers[i] ?? ''),
      `Column ${nextCols}`,
    ];
    const nextRows =
      rows.length > 0
        ? normalizeRows(rows, nextCols)
        : [{ _key: makeKey(), cells: Array.from({ length: nextCols }, () => '') }];
    commit({ headers: nextHeaders, rows: nextRows });
  };

  const handleRemoveColumn = (colIdx: number) => {
    if (colCount <= 1) return;
    const nextHeaders = Array.from({ length: colCount }, (_, i) => headers[i] ?? '').filter(
      (_, i) => i !== colIdx
    );
    const nextRows = normalizeRows(rows, colCount).map((row) => ({
      ...row,
      cells: (row.cells || []).filter((_, i) => i !== colIdx),
    }));
    commit({ headers: nextHeaders, rows: nextRows });
  };

  const handleMoveColumn = (colIdx: number, dir: 'left' | 'right') => {
    const targetIdx = dir === 'left' ? colIdx - 1 : colIdx + 1;
    if (targetIdx < 0 || targetIdx >= colCount) return;

    const swap = <T,>(arr: T[]): T[] => {
      const copy = [...arr];
      const tmp = copy[colIdx];
      copy[colIdx] = copy[targetIdx];
      copy[targetIdx] = tmp;
      return copy;
    };

    const nextHeaders = swap(
      Array.from({ length: colCount }, (_, i) => headers[i] ?? '')
    );
    const nextRows = normalizeRows(rows, colCount).map((row) => ({
      ...row,
      cells: swap(row.cells || []),
    }));
    commit({ headers: nextHeaders, rows: nextRows });
  };

  const handleAddRow = () => {
    const cols = Math.max(colCount, 2);
    const nextHeaders =
      headers.length > 0
        ? headers
        : Array.from({ length: cols }, (_, i) => `Column ${i + 1}`);
    const nextRows: TableRow[] = [
      ...normalizeRows(rows, cols),
      { _key: makeKey(), cells: Array.from({ length: cols }, () => '') },
    ];
    commit({ headers: nextHeaders, rows: nextRows });
  };

  const handleRemoveRow = (rowIdx: number) => {
    const nextRows = rows.filter((_, i) => i !== rowIdx);
    commit({ rows: nextRows });
  };

  const handleMoveRow = (rowIdx: number, dir: 'up' | 'down') => {
    const targetIdx = dir === 'up' ? rowIdx - 1 : rowIdx + 1;
    if (targetIdx < 0 || targetIdx >= rows.length) return;
    const nextRows = [...rows];
    const tmp = nextRows[rowIdx];
    nextRows[rowIdx] = nextRows[targetIdx];
    nextRows[targetIdx] = tmp;
    commit({ rows: nextRows });
  };

  const handleImportPaste = () => {
    const parsed = parsePastedTable(pasteText);
    if (!parsed) {
      setPasteError('Could not detect table rows. Paste from Excel, Google Sheets, CSV, or Markdown.');
      return;
    }
    const nextRows: TableRow[] =
      parsed.rows.length > 0
        ? parsed.rows.map((cells) => ({ _key: makeKey(), cells }))
        : [{ _key: makeKey(), cells: Array.from({ length: parsed.headers.length }, () => '') }];

    commit({
      headers: parsed.headers,
      rows: nextRows,
    });
    setPasteError(null);
    setPasteText('');
    setShowPasteBox(false);
  };

  const isEmpty = colCount === 0 && rows.length === 0;

  return (
    <Stack space={4}>
      {/* Table Title / Caption */}
      <Stack space={2}>
        <Text size={1} weight="semibold">
          Table Title / Caption (Optional)
        </Text>
        <TextInput
          value={val.caption || ''}
          onChange={(e) => commit({ caption: e.currentTarget.value })}
          placeholder="e.g. 2026 Cost & Output Breakdown by Role"
        />
      </Stack>

      {/* Paste Importer Panel */}
      {showPasteBox && (
        <Card padding={3} radius={2} border tone="primary">
          <Stack space={3}>
            <Flex align="center" justify="space-between">
              <Text size={1} weight="semibold">
                Paste from Excel, Google Sheets, CSV, or Markdown
              </Text>
              <Button
                icon={CloseIcon}
                mode="bleed"
                padding={1}
                onClick={() => {
                  setShowPasteBox(false);
                  setPasteError(null);
                }}
              />
            </Flex>
            <Text size={1} muted>
              Copy cells directly from Google Sheets / Excel or paste a Markdown table. The first row becomes your column headers.
            </Text>
            <TextArea
              rows={5}
              value={pasteText}
              onChange={(e) => {
                setPasteText(e.currentTarget.value);
                if (pasteError) setPasteError(null);
              }}
              placeholder={`Metric\tIn-House US\tDesi Marketer Pod\nMonthly Cost\t$8,500\t$999\nOnboarding Time\t4-6 Weeks\t48 Hours`}
            />
            {pasteError && (
              <Text size={1} style={{ color: '#e5484d' }}>
                {pasteError}
              </Text>
            )}
            <Flex gap={2} justify="flex-end">
              <Button
                text="Cancel"
                mode="ghost"
                onClick={() => {
                  setShowPasteBox(false);
                  setPasteError(null);
                }}
              />
              <Button
                icon={CheckmarkIcon}
                text="Import into Table"
                tone="positive"
                onClick={handleImportPaste}
                disabled={!pasteText.trim()}
              />
            </Flex>
          </Stack>
        </Card>
      )}

      {/* Quick Start Empty State */}
      {isEmpty ? (
        <Card padding={4} radius={2} border tone="transparent">
          <Stack space={3}>
            <Text size={1} weight="semibold">
              Choose a quick table size or paste from Excel / Google Sheets:
            </Text>
            <Flex gap={2} wrap="wrap">
              <Button
                icon={AddIcon}
                text="2 Cols × 3 Rows"
                tone="primary"
                mode="ghost"
                onClick={() => handleInitPreset(2, 3)}
              />
              <Button
                icon={AddIcon}
                text="3 Cols × 4 Rows"
                tone="primary"
                onClick={() => handleInitPreset(3, 4)}
              />
              <Button
                icon={AddIcon}
                text="4 Cols × 4 Rows"
                tone="primary"
                mode="ghost"
                onClick={() => handleInitPreset(4, 4)}
              />
              <Button
                icon={ClipboardIcon}
                text="Paste from Excel / Sheets"
                mode="ghost"
                onClick={() => setShowPasteBox(true)}
              />
            </Flex>
          </Stack>
        </Card>
      ) : (
        <Stack space={3}>
          {/* Top Toolbar */}
          <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
            <Flex align="center" gap={2}>
              <Text size={1} weight="semibold">
                Table Grid
              </Text>
              <Badge tone="primary" fontSize={0}>
                {colCount} {colCount === 1 ? 'col' : 'cols'} × {rows.length}{' '}
                {rows.length === 1 ? 'row' : 'rows'}
              </Badge>
            </Flex>
            <Flex gap={2} wrap="wrap">
              <Button
                icon={ClipboardIcon}
                text={showPasteBox ? 'Hide Paste' : 'Paste Excel / Markdown'}
                mode="ghost"
                fontSize={1}
                padding={2}
                onClick={() => setShowPasteBox((s) => !s)}
              />
              <Button
                icon={AddIcon}
                text="Add Column"
                mode="ghost"
                tone="primary"
                fontSize={1}
                padding={2}
                onClick={handleAddColumn}
              />
              <Button
                icon={AddIcon}
                text="Add Row"
                tone="primary"
                fontSize={1}
                padding={2}
                onClick={handleAddRow}
              />
            </Flex>
          </Flex>

          {/* Spreadsheet Grid */}
          <Card border radius={2} style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                minWidth: `${Math.max(colCount * 170 + 130, 520)}px`,
              }}
            >
              <thead>
                <tr
                  style={{
                    background: 'var(--card-badge-default-bg-color, rgba(125, 135, 150, 0.12))',
                    borderBottom: '1px solid var(--card-border-color, #e2e8f0)',
                  }}
                >
                  <th
                    style={{
                      width: '42px',
                      padding: '8px 6px',
                      textAlign: 'center',
                      fontSize: '11px',
                      opacity: 0.7,
                    }}
                  >
                    #
                  </th>
                  {Array.from({ length: colCount }, (_, colIdx) => (
                    <th
                      key={`col-header-${colIdx}`}
                      style={{
                        padding: '8px 6px',
                        textAlign: 'left',
                        borderLeft: '1px solid var(--card-border-color, #e2e8f0)',
                        verticalAlign: 'top',
                      }}
                    >
                      <Stack space={2}>
                        <Flex align="center" justify="space-between" gap={1}>
                          <Text size={0} muted weight="semibold">
                            HEADER {colIdx + 1}
                          </Text>
                          <Flex gap={1}>
                            <Button
                              icon={ArrowLeftIcon}
                              mode="bleed"
                              padding={1}
                              fontSize={0}
                              title="Move column left"
                              disabled={colIdx === 0}
                              onClick={() => handleMoveColumn(colIdx, 'left')}
                            />
                            <Button
                              icon={ArrowRightIcon}
                              mode="bleed"
                              padding={1}
                              fontSize={0}
                              title="Move column right"
                              disabled={colIdx === colCount - 1}
                              onClick={() => handleMoveColumn(colIdx, 'right')}
                            />
                            <Button
                              icon={TrashIcon}
                              mode="bleed"
                              tone="critical"
                              padding={1}
                              fontSize={0}
                              title="Delete column"
                              disabled={colCount <= 1}
                              onClick={() => handleRemoveColumn(colIdx)}
                            />
                          </Flex>
                        </Flex>
                        <TextInput
                          value={headers[colIdx] ?? ''}
                          onChange={(e) => handleHeaderChange(colIdx, e.currentTarget.value)}
                          placeholder={`Header ${colIdx + 1}`}
                          fontSize={1}
                          weight="bold"
                        />
                      </Stack>
                    </th>
                  ))}
                  <th
                    style={{
                      width: '96px',
                      padding: '8px 6px',
                      borderLeft: '1px solid var(--card-border-color, #e2e8f0)',
                      textAlign: 'center',
                      fontSize: '11px',
                      opacity: 0.7,
                    }}
                  >
                    Row Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={colCount + 2}
                      style={{ padding: '16px', textAlign: 'center' }}
                    >
                      <Text size={1} muted>
                        No rows yet. Click &ldquo;Add Row&rdquo; below to start adding data.
                      </Text>
                    </td>
                  </tr>
                ) : (
                  rows.map((row, rowIdx) => (
                    <tr
                      key={row._key || rowIdx}
                      style={{
                        borderBottom:
                          rowIdx < rows.length - 1
                            ? '1px solid var(--card-border-color, #e2e8f0)'
                            : undefined,
                      }}
                    >
                      <td
                        style={{
                          padding: '6px',
                          textAlign: 'center',
                          fontSize: '11px',
                          opacity: 0.65,
                        }}
                      >
                        {rowIdx + 1}
                      </td>
                      {Array.from({ length: colCount }, (_, colIdx) => (
                        <td
                          key={`${row._key || rowIdx}-${colIdx}`}
                          style={{
                            padding: '6px',
                            borderLeft: '1px solid var(--card-border-color, #e2e8f0)',
                          }}
                        >
                          <TextInput
                            value={row.cells?.[colIdx] ?? ''}
                            onChange={(e) =>
                              handleCellChange(rowIdx, colIdx, e.currentTarget.value)
                            }
                            placeholder="Enter cell value..."
                            fontSize={1}
                          />
                        </td>
                      ))}
                      <td
                        style={{
                          padding: '6px',
                          borderLeft: '1px solid var(--card-border-color, #e2e8f0)',
                          textAlign: 'center',
                        }}
                      >
                        <Flex align="center" justify="center" gap={1}>
                          <Button
                            icon={ArrowUpIcon}
                            mode="bleed"
                            padding={1}
                            title="Move row up"
                            disabled={rowIdx === 0}
                            onClick={() => handleMoveRow(rowIdx, 'up')}
                          />
                          <Button
                            icon={ArrowDownIcon}
                            mode="bleed"
                            padding={1}
                            title="Move row down"
                            disabled={rowIdx === rows.length - 1}
                            onClick={() => handleMoveRow(rowIdx, 'down')}
                          />
                          <Button
                            icon={TrashIcon}
                            mode="bleed"
                            tone="critical"
                            padding={1}
                            title="Delete row"
                            onClick={() => handleRemoveRow(rowIdx)}
                          />
                        </Flex>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </Card>

          {/* Bottom quick-add bar */}
          <Flex align="center" justify="space-between">
            <Box>
              <Text size={0} muted>
                Tip: Press Tab to move across cells quickly.
              </Text>
            </Box>
            <Button
              icon={AddIcon}
              text="Add Another Row"
              mode="ghost"
              tone="primary"
              fontSize={1}
              padding={2}
              onClick={handleAddRow}
            />
          </Flex>
        </Stack>
      )}
    </Stack>
  );
}
