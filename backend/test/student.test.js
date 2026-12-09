import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

beforeAll(async()=>{
    await connectTestDB();
});
beforeEach(async()=>{
    await clearTestDB();
});
afterAll(async()=>{
    await closeTestDB();
});

describe("Student API Testing",()=>{

    test("GET students",async ()=>{

        const response=await request(app)
        .get("/api/students");

        expect(response.statusCode).toBe(200);
    });

    //test case 2
 test("POST student", async () => {

    const newStudent = {
        name: "kanika s",
        email: "kanikas@gmail.com",
        department: "cse",
        age: 22,
        password: "kanika",
        imageUrl: "http://example.com/image.jpg",
        imagePublicId: "image123"
    };

    const response = await request(app)
        .post("/api/students")
        .send(newStudent);

    console.log("POST RESPONSE:", response.body);

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Student created successfully");
});

    //test 3
    test("PUT student",async()=>{
        const newStudent={
            name:"kanika s",
            email:"kanikas@gmail.com",
            department:"cse",
            age:22,
            password:"kanika",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response=await request(app)
        .post("/api/students")
        .send(newStudent);
        let studentId=response.body.student._id
        const updatedStudent={
            name:"kani",
            email:"kani@gmail.com",
            department:"csbs",
            age:22,
            password:"kanika",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        }

        //update student
        const respons=await request(app)
        .put(`/api/students/${studentId}`)
        .send(updatedStudent);

        expect(respons.statusCode).toBe(200);
        //expect(response.body.message).toBe("Student created successfully")
    });
});