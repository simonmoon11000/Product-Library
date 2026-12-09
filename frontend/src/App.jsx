import { Box } from "@chakra-ui/react";
import { useColorModeValue } from "./components/ui/color-mode";
import {Route, Routes} from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";
import Navbar from "./components/ui/Navbar";

function App() {
  
  return (
    <Box minH={"100vh"} bg={useColorModeValue("gray.100", "gray.800")}>
      <Navbar /> {/* Put it above the routes so you will see it no matter what page you are on */}
      <Toaster /> {/* Add the Toaster component here to display toast notifications */}
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/create' element={<CreatePage />} />
      </Routes> 
    </Box>
  );
}

export default App;
