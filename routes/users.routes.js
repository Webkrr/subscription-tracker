import {Router} from 'express';
import { get } from 'mongoose';
import { getUsers, getUser } from "../controllers/users.controller.js";
import authorize from '../middlewares/auth.middleware.js';


const usersRouter = Router();

//Get/users
// Get/users/:id

usersRouter.get('/', getUsers);

usersRouter.get('/:id', authorize ,getUser);

usersRouter.post('/', (req, res) => {
  res.send({
    title: 'Create new users'
  });
});

usersRouter.put('/:id', (req, res) => {
  res.send({
    title: 'Update the user'
  });
});

usersRouter.delete('/:id', (req, res) => {
  res.send({
    title: 'Delete User'
  });
});

export default usersRouter;