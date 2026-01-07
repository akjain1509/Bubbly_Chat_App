import { Request, Response } from "express";
import User from "../modals/User";
import becrypt from "bcryptjs";
import { generateToken } from "../utils/token";

export const registerUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  const { email, password, name, avatar } = req.body;

  try {
    let user = await User.findOne({ email });

    // check if user already exists
    if (user) {
      res.status(400).json({
        success: false,
        msg: "User already exists",
      });
      return;
    }

    // create new user
    user = new User({
      email,
      name,
      password,
      avatar: avatar || "",
    });

    // hash the password

    const salt = await becrypt.genSalt(10);
    user.password = await becrypt.hash(password, salt);

    // save the user
    await user.save();

    //token generate
    const token = generateToken(user);
    res.json({
      success: true,
      token,
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
};

export const loginUser = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  try {
    // find user by email
    const user = await User.findOne({ email });
    if (!user) {
      res.status(400).json({
        success: false,
        msg: "Invalid credentials",
      });
      return;
    }

    const isMatch = await becrypt.compare(password, user.password);

    if (!isMatch) {
      res.status(400).json({
        success: false,
        msg: "Invalid credentials",
      });
      return;
    }

    //token generate
    const token = generateToken(user);
    res.json({
      success: true,
      token,
    });
  } catch (error) {
    console.log("error: ", error);
    res.status(500).json({
      success: false,
      msg: "Server error",
    });
  }
};
