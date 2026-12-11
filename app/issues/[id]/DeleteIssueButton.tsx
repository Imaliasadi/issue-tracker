import { TrashIcon } from "@radix-ui/react-icons";
import { Button } from "@radix-ui/themes";

function DeleteIssueButton({ issueId }: { issueId: number }) {
  return (
    <Button color="red" className="w-full">
      <TrashIcon />
      Delete Issue
    </Button>
  );
}

export default DeleteIssueButton;
