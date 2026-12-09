import { Container, Text, VStack, SimpleGrid } from '@chakra-ui/react';
import { Link } from "react-router-dom";
import { useProductStore } from "../store/product";
import { useEffect } from 'react';
import ProductCard from "../components/ui/ProductCard";

const HomePage = () => {
    const { fetchProducts,products } = useProductStore();

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);
    console.log(products);

  return (
    <Container
    maxW="container.xl"
    px={6}
    py={12}
>
        <VStack gap={8}>
            <Text 
            fontSize={"2xl"} 
            fontWeight={"bold"} 
            bgGradient="to-r"
            gradientFrom="teal.500"
            gradientTo="blue.500"      
            bgClip={"text"}
            textAlign={"center"}>
                Current Products 🚀
            </Text>


            <SimpleGrid
                columns={{ base: 1, md: 2, lg: 3 }}
                gap="24px"
                w="full"
            >
                {products.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </SimpleGrid>
            
            {products.length === 0 && (
            <Text fontSize={"md"} textAlign={"center"} fontWeight={"bold"} color={"gray.500"}>
                No products found 🤣{" "}
                <Link to={"/create"}>
                    <Text as={"span"} color={"blue.500"} _hover={{textDecoration:"underline"}}>
                        Create a product!
                    </Text>
                </Link> {/* conditional rendering, if the condition on the left is satisfied, then it will display the javascript on the right, if not then it will display nothing. */}
            </Text>
            )} 
        
        </VStack>
    </Container>
    
  )
};

export default HomePage;