import { useAtom } from "jotai";
import { api, AtomData } from "./atoms/ToDo";
import { Button, Flex, Input, Modal } from "antd";
import axios from "axios";
import { useState } from "react";
import { UserOutlined } from "@ant-design/icons";
import Drawer2 from "./Drawer";

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalOpen2, setIsModalOpen2] = useState(false);
  const [name, setName] = useState("");
  const [idx, setIdx] = useState(null);
  const [search, setSearch] = useState("");

  const showModal = () => {
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
  };
  const showModal2 = () => {
    setIsModalOpen2(true);
  };
  const closeModal2 = () => {
    setIsModalOpen2(false);
  };
  const [data, setData] = useAtom(AtomData);
  const handleDelete = async (id: number) => {
    try {
      await axios.delete(api + "/" + id);
      setData();
    } catch (error) {
      console.error(error);
    }
  };
  const handleEdit = async (id: number, obj: object) => {
    try {
      await axios.put(api + "/" + id, obj);
      setData();
    } catch (error) {
      console.error(error);
    }
  };
  const handleAdd = async (obj: object) => {
    try {
      await axios.post(api, obj);
      setData();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-5 font-sans">
      <div className="justify-end flex items-center gap-[10px]">
        <Input
          size="large"
          placeholder="Search..."
          prefix={<UserOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Button onClick={showModal2} type="primary" className="my-[30px]">
          Add
        </Button>
      </div>
      <Modal
        title="Edit Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen2}
        onCancel={closeModal2}
        footer={null}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            let newObj = {
              name: e.target[0].value,
              status: false,
            };
            handleAdd(newObj);
            closeModal2();
          }}
        >
          <Input
            className="mt-[10px]"
            size="large"
            placeholder="Name please..."
            prefix={<UserOutlined />}
          />
          <br />
          <br />
          <Flex justify="end" gap="small">
            <Button type="primary" htmlType="submit">
              Save
            </Button>
            <Button type="default" htmlType="button">
              Cansel
            </Button>
          </Flex>
        </form>
      </Modal>
      <Modal
        title="Edit Modal"
        closable={{ "aria-label": "Custom Close Button" }}
        open={isModalOpen}
        onCancel={closeModal}
        footer={null}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            let newObj = {
              name: name,
            };
            handleEdit(idx, newObj);
            closeModal();
          }}
        >
          <Input
            className="mt-[10px]"
            size="large"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name please..."
            prefix={<UserOutlined />}
          />
          <br />
          <br />
          <Flex justify="end" gap="small">
            <Button type="primary" htmlType="submit">
              Save
            </Button>
            <Button type="default" htmlType="button">
              Cansel
            </Button>
          </Flex>
        </form>
      </Modal>
      {data
        .filter((e) =>
          e.name.trim().toLowerCase().includes(search.trim().toLowerCase())
        )
        .map((el, i) => (
          <div
            key={i}
            className="bg-gray-50 rounded-lg p-4 mb-4 shadow-sm hover:duration-500 hover:scale-[1.05] flex justify-between items-center"
          >
            <div>
              <h1 className="text-lg font-medium text-gray-800 mb-1">
                {el.name}
              </h1>
              <span
                className={`text-sm font-bold ${
                  el.status ? "text-green-500" : "text-red-500"
                }`}
              >
                {el.status ? "Active" : "Inactive"}
              </span>
            </div>
            <div className="flex gap-[20px]">
              <Button onClick={() => handleDelete(el.id)} type="primary" danger>
                Delete
              </Button>
              <Button
                type="primary"
                onClick={() => {
                  showModal();
                  setName(el.name);
                  setIdx(el.id);
                }}
              >
                Edit
              </Button>
              <Button
                onClick={() => {
                  handleEdit(el.id, { ...el, status: !el.status });
                }}
              >
                Status
              </Button>
              <Drawer2 el={el} />
            </div>
          </div>
        ))}
    </div>
  );
};

export default App;
