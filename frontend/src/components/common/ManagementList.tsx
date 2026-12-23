import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from "@mui/material";
import type { ReactNode } from "react";

type ManagementListProps = {
  title: string;
  columns: string[];
  rows?: ReactNode[][];
};

export default function ManagementList({
  title,
  columns,
  rows = [],
}: ManagementListProps) {
  return (
    <Box sx={{ width: "100%", p: 3 }}>
      {/* Heading */}
      <Typography
        variant="h5"
        sx={{
          fontWeight: "bold",
          mb: 3,
        }}
      >
        {title}
      </Typography>

      {/* Table */}
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell key={column}>
                <strong>{column}</strong>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>

        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={index}>
              {row.map((value, cellIndex) => <TableCell key={cellIndex}>{value}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  );
}
