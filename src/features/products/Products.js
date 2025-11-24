    import { useSelector, useDispatch } from "react-redux";
    import { productsSelector,totalCountSelector, getLimitedProductsAsync, deleteProductAsync, editProductAsync } from "./productsSlice";
    import { useEffect } from "react";
    import PageLayout from "../../components/pageLayout/PageLayout";
    import { useState } from "react";

    import ModalForm from "../../components/modalForm/ModalForm";
    import PaginatedItems from "../../components/pagination/PaginationItems";
    import { toast } from "react-toastify";

    import ProductsForm from "../../components/form/ProductsForm";

    
    const Products = ()=>{
        const products = useSelector(productsSelector);
        const [modal, setModal] = useState(false);
        const [editProduct, setEditProduct] = useState({});

        const dispatch = useDispatch();

        const toggle = (id) =>{
            setModal(!modal);
            if(id){
                const selectedProduct = products.find((product)=> product.id == id );
                console.log(selectedProduct);
                setEditProduct(selectedProduct) ;
            }
        } 

        const handleDelete= (id)=>{
            if(id){
                // const selectedUser = users.find((user)=> user.id == id );
                // console.log(selectedUser);
                // setEditUser(selectedUser);
                // dispatch(actions.deleteUser(id));
                // toast("User deleted Successfully!")
                dispatch(deleteProductAsync({id, products}))
            }
        }

        const handleSubmit= (e)=>{
            e.preventDefault();
            if(!editProduct.title||!editProduct.price){
                toast("Product details can not be empty");
                return;
            }
            console.log("onSubmit", editProduct);
            dispatch(editProductAsync({editProduct, products}));
            // dispatch(actions.editUser(editUser));
            toggle();
            // toast("User details Edited Successfully!");

        }

        // new logic
        const [skipItems, setSkipItems] = useState(0);
        const toatalProducts = useSelector(totalCountSelector);

        const limit = 4;

        const pageCount = Math.ceil(products? toatalProducts/ limit: 0);


        const handlePageClick = (event)=>{
            
            const newSkipItem = (event.selected * limit) % toatalProducts;
            setSkipItems(newSkipItem);

            console.log("Skip Items",skipItems);
        }

        useEffect(()=>{
            dispatch(getLimitedProductsAsync({limit, skipItems}));
        },[skipItems])
         
        useEffect(()=>{
            // dispatch(getAllProductsAsync());
            // console.log(products);   
            dispatch(getLimitedProductsAsync({limit, skipItems}));
        },[])

        return <>
            <PageLayout >
                <ModalForm modal={modal} editUser={editProduct} setEditUser={setEditProduct} toggle={toggle} handleSubmit={handleSubmit} isproduct={true}>
                    <ProductsForm editItem={editProduct} setEditItem={setEditProduct} handleSubmit={handleSubmit}/>
                </ModalForm>
                {/* <TableComp data={products} toggle={toggle} handleDelete={handleDelete}/> */}
                <PaginatedItems pageCount={pageCount} isproduct={true} currentItems={products} toggle={toggle} handleDelete={handleDelete} handlePageClick={handlePageClick}/>
            </PageLayout>

        </>
    }

    export default Products