const express = require("express");
const router = express.Router();

const Task = require("../models/Task");

// Add Task

router.post("/add", async(req,res)=>{

    try{

        const task = await Task.create({
            text:req.body.text
        });

        res.status(201).json(task);

    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});

// Get Tasks

router.get("/tasks",async(req,res)=>{

    try{

        const tasks = await Task.find().sort({
            createdAt:-1
        });

        res.json(tasks);

    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});

module.exports = router;