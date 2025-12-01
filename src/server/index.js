  import express from 'express';
  import routes from '../server/routes/main.route.js';
 import mongoose from 'mongoose';
 import cors from 'cors';

  const app = express();
   
  app.use(express.json());
  
  app.use(cors());
  
  app.use('/v1', routes);
   
  const dbConnect =  async () => {
      try{
       
         await mongoose.connect("mongodb+srv://adilkhursheed2016:Adil0786@cluster-adil-02.op14hnp.mongodb.net/user_db?appName=Cluster-Adil-02");    
          console.log(`database connection successful',`);         
      }
      catch(error){
        console.log(error);
      }

}

dbConnect();

  app.listen(3000, () => {
    console.log('Server is running on port 3000')
  });


