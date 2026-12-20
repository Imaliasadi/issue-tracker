import { Select } from "@radix-ui/themes";
import React from "react";

function Assigneeselect() {
  return (
    <Select.Root>
      <Select.Trigger placeholder="Assign..." />
      <Select.Content>
        <Select.Group>
          <Select.Label>Suggustions</Select.Label>
          <Select.Item value="1">Ali Asadi</Select.Item>
        </Select.Group>
      </Select.Content>
    </Select.Root>
  );
}

export default Assigneeselect;
