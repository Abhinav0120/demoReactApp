    // import styles from "./home.module.css";
    import PageLayout from "../../components/pageLayout/PageLayout";
    
    import { usersApiSelector, fetchUsersFromApiAsync, actions } from "./usersApiSlice";
    import { useEffect, useState } from "react";
    import { useDispatch, useSelector } from "react-redux";

    import ModalForm from "../../components/modalForm/ModalForm";
    import PaginatedItems from "../../components/pagination/PaginationItems";
    import { toast } from "react-toastify";

    import UsersForm from "../../components/form/UsersForm";
    const Home = () => {
        // const [allUsers, setAllUsers] = useState([]);
        const [editUser, setEditUser] = useState({ username: "", phone: "", email: "" });

        const dispatch = useDispatch();
        const users = useSelector(usersApiSelector);

        const [modal, setModal] = useState(false);

        useEffect(() => {
            dispatch(fetchUsersFromApiAsync());

        },[])

        const toggle = (id) =>{
            setModal(!modal);
            if(id){
                const selectedUser = users.find((user)=> user.id == id );
                console.log(selectedUser);
                setEditUser(selectedUser);
            }
        } 

        const handleSubmit= (e)=>{
            e.preventDefault();
            if(!editUser.email||!editUser.phone||!editUser.username){
                toast("User details can not be empty");
                return;
            }
            console.log("onSubmit", editUser);
            dispatch(actions.editUser(editUser));
            toggle();
            toast("User details Edited Successfully!");

        }

        const handleDelete= (id)=>{
            if(id){
                // const selectedUser = users.find((user)=> user.id == id );
                // console.log(selectedUser);
                // setEditUser(selectedUser);
                dispatch(actions.deleteUser(id));
                toast("User deleted Successfully!")
            }
        }

        // logic for pagination
        const [itemOffset, setItemOffset] = useState(0);

        // Simulate fetching items from another resources.
        // (This could be items from props; or items loaded in a local state
        // from an API endpoint with useEffect and useState)
        const itemsPerPage = 4;
        const items = users;
        const endOffset = itemOffset + itemsPerPage;
        console.log(`Loading items from ${itemOffset} to ${endOffset}`);
        const currentItems = items?.slice(itemOffset, endOffset);
        const pageCount = Math.ceil(items?.length / itemsPerPage);

        // Invoke when user click to request another page.
        const handlePageClick = (event) => {
            const newOffset = (event.selected * itemsPerPage) % items.length;
            console.log(
            `User requested page number ${event.selected}, which is offset ${newOffset}`
            );
            setItemOffset(newOffset);
        };

        return (<>
            {/* {console.log("Home editing user", editUser)} */}
            <PageLayout>
                {/* <Button color="danger" onClick={toggle}>
                    Click Me
                </Button> */}
                <ModalForm modal={modal} editItem={editUser} setEditItem={setEditUser} toggle={toggle} handleSubmit={handleSubmit}>
                    <UsersForm editItem={editUser} setEditItem={setEditUser} handleSubmit={handleSubmit}/>
                </ModalForm>
                {/* <TableComp users={users} toggle={toggle} handleDelete={handleDelete}/> */}
                <PaginatedItems pageCount={pageCount} currentItems={currentItems} toggle={toggle} handleDelete={handleDelete} handlePageClick={handlePageClick}/>
                
            </PageLayout>
        </>)
    }

    export default Home;