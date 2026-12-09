import { Container, Flex, Text, HStack, Button } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { CiSquarePlus } from "react-icons/ci";
import { useColorMode } from "./color-mode";

import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";

const Navbar = () => {
    const {colorMode, toggleColorMode} = useColorMode();

  return ( 
    <Container maxW="1140px" px={4}>
      <Flex
        h={16}
        alignItems="center"
        justifyContent="space-between"
        flexDirection={{ base: "column", sm: "row" }}
      >
        <Text
        fontSize={{ base: "22px", sm: "28px" }}
        fontWeight="bold"
        textTransform="uppercase"
        textAlign="center"
        bgGradient="to-l"
        gradientFrom="cyan.400"
        gradientTo="blue.500"
        bgClip="text"
        >
            <Link to="/">Product Store 🛒</Link>
        </Text>

        <HStack gap={2} alignItems="center">
          <Link to="/create">
            <Button>
              <CiSquarePlus fontSize="24px" />
            </Button>
          </Link>
          <Button onClick={toggleColorMode}>
            {colorMode === "light" ? <IoMoon /> : <LuSun size="20"/>} 
          </Button>
        </HStack>
      </Flex>
    </Container>
  );
};

export default Navbar;