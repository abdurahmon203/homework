import { useState } from "react";
import { Button, Drawer } from "antd";

const Drawer2 = ({ el }) => {
  const [open, setOpen] = useState(false);
  const showDrawer = () => {
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
  };
  return (
    <div>
      <Button
        onClick={showDrawer}
        color="orange"
        variant="dashed"
        className="bg-orange-500 text-white border-none"
      >
        Info
      </Button>

      <Drawer
        title={
          <span className="text-lg font-bold text-gray-800">
            {el.name}'s Information
          </span>
        }
        onClose={onClose}
        open={open}
      >
        <div className="space-y-4 ">
          <div className="text-gray-600 flex items-center gap-[10px]">
            <p className="text-sm font-medium">ID:</p>
            <p className="text-base">{el.id}</p>
          </div>

          <div className="text-gray-600 flex items-center gap-[10px] ">
            <p className="text-sm font-medium">Name:</p>
            <p className="text-base">{el.name}</p>
          </div>

          <div className="flex items-center gap-[10px] ">
            <p className="text-sm font-medium text-gray-600">Status:</p>
            <span
              className={`inline-block cursor-pointer px-4 py-1 rounded-full text-sm font-semibold 
                ${
                  el.status
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
            >
              {el.status ? "Active" : "Inactive"}
            </span>
          </div>
        </div>
      </Drawer>
    </div>
  );
};

export default Drawer2;
