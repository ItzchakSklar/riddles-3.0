import RiddlesRouter from "./Riddle.Routes.js";
import PlayerRouter from "./User.Routes.js"

export default function configRoutes(app) {

  app.use('/riddles', RiddlesRouter);
  app.use('/user', PlayerRouter)  
  
}

