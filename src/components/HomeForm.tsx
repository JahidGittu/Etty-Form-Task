import Input from "./ui/input";


function HomeForm() {
    return (
        <div className="w-[410px] h-[520px] border-primary p-5 rounded-xl flex flex-col gap-5">
            <Input placeholder="All Pages" showCheckbox />
            <Input placeholder="All Pages" showCheckbox checkboxProps={{ variant: "outline-secondary" }} />
            <Input placeholder="All Pages" showCheckbox checkboxProps={{ variant: "outline-primary" }} />
            <Input placeholder="All Pages" showCheckbox checkboxProps={{ variant: "secondary" }} />
            <Input placeholder="All Pages" showCheckbox checkboxProps={{ variant: "primary" }} />
            <Input placeholder="All Pages" showCheckbox checkboxProps={{ variant: "secondary" }} />
            <Input placeholder="All Pages" showCheckbox checkboxProps={{ variant: "primary" }} />
            <Input placeholder="All Pages" showCheckbox checkboxProps={{ variant: "outline-secondary" }} />

        </div>
    );
}

export default HomeForm;


