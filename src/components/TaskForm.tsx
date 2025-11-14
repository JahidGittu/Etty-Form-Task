import Checkbox from "./ui/checkbox";


export default function TaskForm() {
  return (
    <div className="w-[65px] h-[425px] border-primary p-5 rounded-xl flex flex-col gap-5">
      <Checkbox />
      <Checkbox variant="outline-secondary"/>
      <Checkbox variant="outline-primary" />
      <Checkbox variant="secondary" />
      <Checkbox variant="primary" />
      <Checkbox variant="secondary" />
      <Checkbox variant="primary" />
      <Checkbox variant="outline-secondary"/>
      <Checkbox />
    </div>
  );
}
