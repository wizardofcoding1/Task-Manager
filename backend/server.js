import app from "./src/app.js";
import connectionDB from "./src/config/database.js";
const PORT = process.env.PORT || 5000;

async function startServer(){
      try{
            // Connect to the database
            await connectionDB();
            
            // Start the server
            app.listen(PORT, () => {
                  console.log(`Server is running on port ${PORT}`);
            });

      }catch(error){
            console.error("Error starting the server:", error);
            process.exit(1);
      }

}

// Start the server
startServer();