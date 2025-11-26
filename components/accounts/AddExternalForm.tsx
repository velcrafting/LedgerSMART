// components/AddExternalForm.tsx
import { useState } from "react";
import { Box, Input, Button } from "@ledgerhq/react-ui";
import type { FC } from "react";

type Props = { onAdd: (addr: string) => void };

const AddExternalForm: FC<Props> = ({ onAdd }) => {
  const [value, setValue] = useState("");

  const submit = () => {
    const trimmed = value.trim();
    if (trimmed) {
      onAdd(trimmed);
      setValue("");
    }
  };

  return (
    <Box
      mb={4}
      as="form"
      onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        submit();
      }}
    >
      <Input
        placeholder="0x1234… or SOL address"
        value={value}
        onChange={(e) => setValue(e)} 
      />
      <Box mt={2}>
        <Button onClick={submit}>Add Watch‑Only</Button>
      </Box>
    </Box>
  );
};

export default AddExternalForm;