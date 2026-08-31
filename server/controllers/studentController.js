const db = require('../config/db');

// READ ALL (Lấy danh sách)
exports.getAllStudents = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Students');
        res.status(200).json({ success: true, data: rows });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// READ ONE (Lấy 1 sinh viên)
exports.getStudentById = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query('SELECT * FROM Students WHERE student_id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ success: false, message: 'Không tìm thấy' });
        res.status(200).json({ success: true, data: rows[0] });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// CREATE (Thêm mới)
exports.createStudent = async (req, res) => {
    try {
        const { full_name, email, phone } = req.body;
        const [result] = await db.query(
            'INSERT INTO Students (full_name, email, phone) VALUES (?, ?, ?)',
            [full_name, email, phone]
        );
        res.status(201).json({ success: true, message: 'Thêm thành công', id: result.insertId });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// UPDATE (Sửa)
exports.updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { full_name, email, phone } = req.body;
        await db.query(
            'UPDATE Students SET full_name = ?, email = ?, phone = ? WHERE student_id = ?',
            [full_name, email, phone, id]
        );
        res.status(200).json({ success: true, message: 'Cập nhật thành công' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE (Xóa)
exports.deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM Students WHERE student_id = ?', [id]);
        res.status(200).json({ success: true, message: 'Xóa thành công' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};