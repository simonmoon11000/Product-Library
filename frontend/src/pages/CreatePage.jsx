import { VStack, Container, Heading, Box, Input, Button, Text } from "@chakra-ui/react";
import { toaster } from "../components/ui/toaster";
import { useState } from "react";
import { useColorModeValue } from "../components/ui/color-mode";
import { useProductStore } from "../store/product";

const CreatePage = () => {
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
  });

  const {createProduct} = useProductStore();

  const handleAddProduct = async() => {
    const {success,message} = await createProduct(newProduct);
    if(!success){
        toaster.create({ // Display an error toast notification
            title: "Error",
            description: message,
            type: "error",
            duration: 3000, // 3 seconds
        })
    }else{
        toaster.create({ // Display a success toast notification
            title: "Success",
            description: message,
            type: "success",
            duration: 3000, // 3 seconds
        })
        setNewProduct({name:"", price:"", image:""}); // Clear the user input boxes after successful product creation
        
    }
  }

  return <Container maxW={"600px"}>
    <VStack gap={8}>
        <Heading as={"h1"} size={"2xl"} textAlign={"center"} mb={8}
        >
            <Text 
            fontSize={"2xl"} 
            fontWeight={"bold"} 
            bgGradient="to-r"
            gradientFrom="teal.500"
            gradientTo="blue.500"      
            bgClip={"text"}
            textAlign={"center"}>
                Create New Product 
            </Text>
        </Heading>

        <Box
        w={"full"} bg={useColorModeValue("white", "gray.700")}
        p={6} rounded={"lg"} shadow={"md"} 
        >
            <VStack gap={4}>
                <Input 
                placeholder='Product Name'
                name='name'
                value={newProduct.name}
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                />
                <Input 
                placeholder='Price'
                name='price'
                value={newProduct.price}
                onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                />
                <Input 
                placeholder='Image URL'
                name='image'
                value={newProduct.image}
                onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                />

                <Button colorPalette="blue" w="full" onClick={handleAddProduct}>
                    Add Product
                </Button>
            </VStack>
        </Box>
     </VStack>
    </Container>;
};

export default CreatePage;