const Task = require("../models/Task");
// const User = require("../models/User");
const excelJS = require("exceljs")

// @desc Export all tasks as an Excel File
// @route GET/api/reports/export/tasks
// @access Private(Admin)

const exportTaskReport  = async (req, res) => {
    try{
        const tasks = await Task.find().populate("assignedTo", "name email");

        const workbook = new excelJS.workbook();

        const worksheet = workbook.addWorksheet("Tasks Report");

        worksheet.columns = [
            {header:"Task ID", key:"_id", width:25},
            { header: 'Title', key: 'title', width: 30 },
            { header: 'Description', key: 'description', width: 50 },
            { header: 'Priority', key: 'priority', width: 15 },
            { header: 'Status', key: 'status', width: 20},
            { header: 'Due Date', key: 'dueDate', width: 20},
            { header: 'Assigned To', key: 'assignedTo', width: 30},
        ];

        tasks.forEach((task)=>{
            const assignedTo = task.assignedTo.map((user) => `${user.name} (${user.email})`).
            join(", ");
            worksheet.addRow({
                _id:task._id,
                title: task.title,
                description: task.description,
                priority: task.priority,
                status: task.status,
                dueDate: task.dueDate.toISOString().split("T")[0],
                assignedTo: assignedTo || "Unassigned"
            });
        });

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="task_report.xlsx"');

    return workbook.xlsx.write(res).then(() => {
        res.end();
    })

    }catch(error){
        res.status(500).json({message:"Error Exporting tasks", error: error.message})
    }
}


// @desc Export user-task report as an Excel File
// @route GET/api/reports/export/users
// @access Private(Admin)

const exportUserReport  = async (req, res) => {
    try{
        // const users = await User.find().select("name email _id").lean();

        const assignedTaskStats = await Task.aggregate([
            { $unwind: "$assignedTo" },
            {
                $group: {
                    _id: "$assignedTo",
                    taskCount: { $sum: 1 },
                    pendingTasks: { $sum: { $cond: [{ $eq: ["$status", "Pending"] }, 1, 0] } },
                    inProgressTasks: { $sum: { $cond: [{ $eq: ["$status", "In Progress"] }, 1, 0] } },
                    completedTasks: { $sum: { $cond: [{ $eq: ["$status", "Completed"] }, 1, 0] } },
                }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "user"
                }
            },
            { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    _id: 1,
                    name: "$user.name",
                    email: "$user.email",
                    taskCount: 1,
                    pendingTasks: 1,
                    inProgressTasks: 1,
                    completedTasks: 1,
                }
            }
        ]);

        const workbook = new excelJS.workbook();

        const worksheet = workbook.addWorksheet("User Task Report");

        worksheet.columns = [
            { header: 'User Name', key: 'name', width: 30 },
            { header: 'Email', key: 'email', width: 40 },
            { header: 'Total Assigned Tasks', key: 'taskCount', width: 20 },
            { header: 'Pending Tasks', key: 'pendingTasks', width: 20 },
            { header: 'In Progress Tasks', key: 'inProgressTasks', width: 20 },
            { header: 'Completed Tasks', key: 'completedTasks', width: 20 },
        ];

        Object.values(assignedTaskStats).forEach((user) => {
            worksheet.addRow({
                name: user.name,
                email: user.email,
                taskCount: user.taskCount,
                pendingTasks: user.pendingTasks,
                inProgressTasks: user.inProgressTasks,
                completedTasks: user.completedTasks,
            });
        });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename="user_task_report.xlsx"');

        return workbook.xlsx.write(res).then(() => {
            res.end();
        })

    }catch(error){
        res.status(500).json({message:"Error Exporting users", error: error.message})
    }
}

module.exports = {exportTaskReport, exportUserReport};

