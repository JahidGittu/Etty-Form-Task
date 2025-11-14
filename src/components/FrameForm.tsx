import { useState } from "react";
import Button from "./ui/button";
import Input from "./ui/input";

function FrameForm() {
  const [allChecked, setAllChecked] = useState(false);
  const [pageChecks, setPageChecks] = useState([false, false, false, false]);

  const handleAllChange = (checked: boolean) => {
    setAllChecked(checked);
    setPageChecks([checked, checked, checked, checked]);
  };

  const handlePageChange = (index: number, checked: boolean) => {
    const updated = [...pageChecks];
    updated[index] = checked;
    setPageChecks(updated);
    setAllChecked(updated.every(Boolean));
  };

  return (
    <div className="w-[578px] h-[794px] bg-white px-24 pt-20 flex flex-col">
      <form
        className="flex flex-col gap-4
                   shadow-[0_0_4px_rgba(20,20,20,1)]
                   shadow-[0_-8px_15px_rgba(20,20,20,1)]
                   bg-white rounded-md"
      >
        <header>
          <Input
            placeholder="All Pages"
            showCheckbox
            checkboxProps={{
              checked: allChecked,
              onChange: handleAllChange,
            }}
          />
        </header>

        <hr className="border-2 border-gray-300 w-full" />

        <main className="flex flex-col gap-2">
          {["Page 1", "Page 2", "Page 3", "Page 4"].map((title, idx) => (
            <Input
              key={idx}
              placeholder={title}
              showCheckbox
              checkboxProps={{
                checked: pageChecks[idx],
                onChange: (checked) => handlePageChange(idx, checked),
              }}
            />
          ))}
        </main>

        <hr className="border-2 border-gray-300 w-full" />

        <footer className="mt-auto py-3 px-4">
          <Button variant="primary">Done</Button>
        </footer>
      </form>
    </div>
  );
}

export default FrameForm;
