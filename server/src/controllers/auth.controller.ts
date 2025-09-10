import { Request, Response } from "express";

const signUp = async (req: Request, res: Response) => {
  try {
    res.status(201).json({ message: "User signed up successfully" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal server error" });
    return;
  }
};

const logIn = async (req: Request, res: Response) => {
  try {
    res.status(200).json({ message: "User logged in successfully" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal server error" });
    return;
  }
};

const logOut = async (req: Request, res: Response) => {
  try {
    res.status(200).json({ message: "User logged out successfully" });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Internal server error" });
    return;
  }
};

export { signUp, logIn, logOut };
