
import { useState } from "react";
import {
    Box,
    Image,
    Heading,
    Text,
    HStack,
    VStack,
    IconButton,
    Input,
    Button,
    Dialog,
} from "@chakra-ui/react";

import { LuTrash2, LuPencil } from "react-icons/lu";
import { useColorModeValue } from "./color-mode";
import { useProductStore } from "../../store/product";
import { toaster } from "./toaster";

const ProductCard = ({ product }) => {

    // Stores the values currently being edited.
    const [updatedProduct, setUpdatedProduct] = useState(product);

    // Changes colors depending on light or dark mode.
    const textColor = useColorModeValue("gray.600", "gray.200");
    const bg = useColorModeValue("white", "gray.700");

    // Gets the delete and update functions from Zustand.
    const { deleteProduct, updateProduct } = useProductStore();

    // Tracks whether the edit dialog is open.
    const [isOpen, setIsOpen] = useState(false);

    // Opens the dialog and resets the inputs to the current product.
    const onOpen = () => {
        setUpdatedProduct(product);
        setIsOpen(true);
    };

    // Closes the dialog.
    const onClose = () => setIsOpen(false);

    // Deletes a product and displays a success or error notification.
    const handleDeleteProduct = async (pid) => {
        const { success, message } = await deleteProduct(pid);

        toaster.create({
            title: success ? "Success" : "Error",
            description: message,
            type: success ? "success" : "error",
            duration: 3000,
        });
    };

    // Updates a product and closes the dialog if successful.
    const handleUpdateProduct = async (pid, updatedProduct) => {
        const { success, message } = await updateProduct(pid, updatedProduct);

        onClose();
            if(!success) {
                toaster.create({
                    title: "Error",
                    description: message,
                    type: "error",
                    duration: 3000,
                });
            }else{
                toaster.create({
                    title: "Success",
                    description: "Product updated successfully.",
                    type: "success",
                    duration: 3000,
                });
            }
    };

    return (
        <>
            {/* Product card and hover animation */}
            <Box 
                shadow="lg"
                rounded="lg"
                overflow="hidden"
                transition="transform 0.2s ease"
                _hover={{ transform: "translateY(-5px)" }}
                bg={bg}
            >
                {/* Product image */}
                <Image
                    src={product.image}
                    alt={product.name}
                    h={48}
                    w="full"
                    objectFit="cover"
                />

                <Box p={4}>
                    {/* Product name */}
                    <Heading as="h3" size="md" mb={2}>
                        {product.name}
                    </Heading>

                    {/* Product price */}
                    <Text
                        fontSize="xl"
                        fontWeight="bold"
                        color={textColor}
                        mb={4}
                    >
                        ${Number(product.price).toFixed(2)}
                    </Text>

                    {/* Edit and delete buttons */}
                    <HStack gap={2}>
                        <IconButton
                            aria-label="Edit product"
                            onClick={onOpen}
                            colorPalette="blue"
                        >
                            <LuPencil />
                        </IconButton>

                        <IconButton
                            aria-label="Delete product"
                            onClick={() => handleDeleteProduct(product._id)}
                            colorPalette="red"
                        >
                            <LuTrash2 />
                        </IconButton>
                    </HStack>
                </Box>
            </Box>

            {/* Dialog is outside the transformed product card */}
            {isOpen && (
                <Dialog.Root
                    open={isOpen}
                    onOpenChange={(e) => setIsOpen(e.open)}
                    modal
                >
                    <Dialog.Backdrop />

                    <Dialog.Positioner>
                        <Dialog.Content>
                            <Dialog.Header>
                                <Dialog.Title>Update Product</Dialog.Title>
                            </Dialog.Header>

                            <Dialog.CloseTrigger />

                            <Dialog.Body>
                                <VStack gap={4}>

                                    {/* Updates the product name */}
                                    <Input
                                        placeholder="Product Name"
                                        value={updatedProduct.name}
                                        onChange={(e) =>
                                            setUpdatedProduct(prev => ({
                                                ...prev,
                                                name: e.target.value
                                            }))
                                        }
                                    />

                                    {/* Updates the product price */}
                                    <Input
                                        placeholder="Price"
                                        type="number"
                                        value={updatedProduct.price}
                                        onChange={(e) =>
                                            setUpdatedProduct(prev => ({
                                                ...prev,
                                                price: e.target.value
                                            }))
                                        }
                                    />

                                    {/* Updates the product image URL */}
                                    <Input
                                        placeholder="Image URL"
                                        value={updatedProduct.image}
                                        onChange={(e) =>
                                            setUpdatedProduct(prev => ({
                                                ...prev,
                                                image: e.target.value
                                            }))
                                        }
                                    />

                                </VStack>
                            </Dialog.Body>

                            <Dialog.Footer>
                                {/* Closes without saving */}
                                <Button
                                    colorPalette="gray"
                                    onClick={onClose}
                                >
                                    Cancel
                                </Button>

                                {/* Saves the updated product */}
                                <Button
                                    colorPalette="blue"
                                    onClick={() =>
                                        handleUpdateProduct(
                                            product._id,
                                            updatedProduct
                                        )
                                    }
                                >
                                    Update
                                </Button>
                            </Dialog.Footer>
                        </Dialog.Content>
                    </Dialog.Positioner>
                </Dialog.Root>
            )}
        </>
    );
};

export default ProductCard;
