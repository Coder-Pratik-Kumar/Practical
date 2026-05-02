 const Student = require("../models/Student");

exports.createStudent = async (req, res) => {
    try {
        const { name, marks, course } = req.body;

        if (!name || marks === undefined || !course) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const student = new Student({ name, marks, course });
        await student.save();

        res.status(201).json(student);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.status(200).json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json(student);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.updateStudent = async (req, res) => {
    try {
        const { name, marks, course } = req.body;

        if (!name || marks === undefined || !course) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { name, marks, course },
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json(student);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.status(200).json({ message: "Student deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getTopper = async (req, res) => {
    try {
        const topper = await Student.findOne().sort({ marks: -1 });

        if (!topper) {
            return res.status(404).json({ message: "No students found" });
        }

        res.status(200).json(topper);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};