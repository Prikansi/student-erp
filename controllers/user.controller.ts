import { Request, Response } from "express";
import * as userService from "../services/user.service";

//Get all Users

// ✅ Get all users
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getUsers(req.query);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users" });
  }
};

export const getUserById = async (req: Request, res:Response) => {
    try {
        const id = Number(req.params.id);
        const users = await userService.getSingleUser(id);
        if(!users) {
            return res.status(404).json({ message: "User not Found"})
        }
        res.status(200).json(users)
    }catch (error) {
        res.status(500).json({message: "Failed to  fetch the user "})
    }
};

export const updateUSer = async (req: Request, res:Response) => {
    try{
        const id = Number(req.params.id)
        const data = req.body;

        const users = await userService.updateUser(id, data);

        res.status(200).json(users)
    }catch (error) {
        res.status(500).json({message: "Failed to update the user"});
    }
};

export const deleteUSer = async (req: Request, res:Response) => {
    try {
        const id = Number(req.params.id);
        await userService.deleteUser(id);

        res.status(200).json({
            message: "USer deleted successfully"
        })
    } catch (error) {
        res.status(500).json({message: "Failed to delete user"})
    }
};


//=======================================================Get current LOgged In USer
export const getCurrentUser = async (req: any, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await userService.getSingleUser(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ❗ Remove password before sending
    const { password, ...safeUser } = user;

    res.status(200).json(safeUser);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch current user" });
  }
};