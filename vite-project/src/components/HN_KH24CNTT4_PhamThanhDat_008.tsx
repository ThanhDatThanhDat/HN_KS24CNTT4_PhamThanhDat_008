import { Button, Input } from "antd";
import { CirclePlus, Clapperboard, Film, House, NotebookPen, Pencil, Projector, Trash2 } from "lucide-react";
import { useState } from "react";
import { v7 as uuid } from "uuid";

interface Task {
  id: number | string;
  name: string;
  isCompleted: boolean;
}

export default function HN_KH24CNTT4_PhamThanhDat_008() {
    const [task, setTask] = useState<string>("");
  const [error, setError] = useState<string>("");   
  const [tasks, setTasks] = useState<Task[]>(() => {
  
    const taskLocals = localStorage.getItem("tasks");

    return taskLocals ? JSON.parse(taskLocals) : [];
  });

  const [editId, setEditId] = useState<number | string | null>(null); 
  const [editName, setEditName] = useState<string>(""); 

  // Lấy giá trị trong input
  const handleChangeTask = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.value) {
      setError("Tên công việc không được để trống");
      return;
    } else {
      setError("");
        setTask(e.target.value);
        }
    };

    // Sự kiện submit form
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!task.trim()) {
        setError("Tên công việc không được để trống");
        return;
        }

        const newTask: Task = {
        id: uuid(),
        name: task,
        isCompleted: false,
        };

        const taskClones = [...tasks, newTask];
    
        setTasks(taskClones);

        localStorage.setItem("tasks", JSON.stringify(taskClones));

        setTask("");
    };

    //  cập nhật
    const handleChangeStatus = (id: number | string) => {
        const updateTasks = tasks.map((task: Task) => {
        if (task.id === id) {
            task.isCompleted = !task.isCompleted;
        }
        return task;
        });

        setTasks(updateTasks);

        localStorage.setItem("tasks", JSON.stringify(updateTasks));
    };

    //  xóa 
    const handleDelete = (id: number | string) => {
        const newTasks = tasks.filter((task) => task.id !== id);
        setTasks(newTasks);
        localStorage.setItem("tasks", JSON.stringify(newTasks));
    };

    //  bắt đầu sửa 
    const handleEdit = (task: Task) => {
        setEditId(task.id);
        setEditName(task.name);
    };

    const completedCount = tasks.filter((task) => task.isCompleted).length;

  return (
    <>
      <div className="bg-purple-500 h-[1000px]">
        <div className="pt-[20px]">
            <div className="flex justify-center text-[30px] gap-3">
                <div>
                    <Clapperboard/>
                </div>
                <div className=" text-white">
                    <h1>Quản lý phim chiếu</h1>
                </div>
            </div>
            <div className="flex justify-center text-white">
                <p>Thêm, sửa và quản lý các bộ phim chuẩn bị được chiếu</p>
            </div>
        </div>

        <form onSubmit={handleSubmit}>
            <div className=" w-[1000px] h-[150px] border-gray-400 bg-white ml-[250px] mt-[30px] p-[30px] rounded-[15px]">
                <div className="flex mb-[30px]">
                    <Film/>
                    <h3 className="text-[18px]">Tên phim</h3>
                </div>
                <div className="flex gap-[20px]">
                    <Input
                        placeholder="Nhập tên phim chuẩn bị chiếu..."
                        onChange={handleChangeTask}
                    />
                    <Button htmlType="submit" type="primary">
                        <CirclePlus/>
                        Thêm phim
                    </Button>
                </div>
                {error && (
                    <p className="mb-6 text-red-600 text-[14px]">
                    Tên phim không được để trống
                    </p>
                )}
            </div>
        </form>

        <div className="w-[1000px] h-[100px] border-gray-400 bg-purple-400 ml-[250px] rounded-[15px] ">
            <div className="flex justify-center mt-[30px] text-[25px] gap-3 pt-[20px]">
                <Projector/>
                <h3 className=" text-white">Danh sách phim</h3>
            </div>
            <p className="flex justify-center text-white"> <span>{tasks.length}  phim</span></p>
        </div>

        {/* Hiển thị phim sau khi thêm */}
        <div>
            <div className="w-[250px] h-[110px] bg-white mt-[30px] rounded-[10px] ml-[250px] mr-[250px] p-[20px]">
                <h3 className="text-[18px]">Mưa đỏ</h3>
                <div className="flex">
                    <NotebookPen/>
                    <p>Thêm lúc : </p>
                </div>
                <div className="flex items-center gap-3 justify-end">
                    <Pencil
                        size={18}
                        className="text-blue-500 hover:text-blue-700 cursor-pointer"
                    />
                    <Trash2
                        size={18}
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                    />
                </div>
            </div>
        </div>

      </div>
    </>
  )
}
