import express from "express";
import roleMiddleware from "../middleware/roleMiddleware.js";
import authMiddleWare from "../middleware/authMiddleware.js";
import {
    getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent,
    getProfile,
    registerStudent,
    loginStudent
} from "../controller/StudentController.js";
import validateSchema from "../middleware/validateSchema.js";
import upload from "../middleware/upload.js";

const router = express.Router();
/*
router.get("/profile", authMiddleWare, getProfile)

router.post("/register", validateSchema, registerStudent);

router.post("/login",loginStudent)

router.get("/", authMiddleWare,roleMiddleware("admin","student"),getStudents);

router.post("/",authMiddleWare,roleMiddleware("admin"),addStudent)

router.post("/",  upload.single("file"),validateSchema, addStudent);

router.get("/:id", getStudent); 

router.put("/:id",authMiddleWare,roleMiddleware("admin"), updateStudent);

router.delete("/:id",authMiddleWare,roleMiddleware("admin"), deleteStudent)



// Image upload testing API
router.post("/upload", upload.single("file"), (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            message: "No file uploaded",
            success: false
        });
    }

    return res.status(200).json({
        message: "Image uploaded successfully",
        success: true,
        filename: req.file.filename,
        path: req.file.path
    });
});
*/
router.post("/",addStudent);
router.get("/",getStudents);
router.put("/:id",updateStudent);
router.delete("/:id",deleteStudent);

router.post("/:id",getStudent);


export default router;