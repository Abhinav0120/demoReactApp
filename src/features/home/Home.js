    import styles from "./home.module.css";
    import PageLayout from "../../components/pageLayout/PageLayout";
    import { Table, Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'
    // import { Form, FormGroup, Label, Input, FormText } from 'reactstrap'

    import { usersApiReducers, usersApiSelector, fetchUsersFromApiAsync, actions } from "./usersApiSlice";
    import { useEffect, useState } from "react";
    import { useDispatch, useSelector } from "react-redux";

    import TableComp from "../../components/table/TableComp";
    import ModalForm from "../../components/modalForm/ModalForm";
    import PaginatedItems from "../../components/pagination/PaginationItems";
    import { toast } from "react-toastify";
    const Home = () => {
        // const [allUsers, setAllUsers] = useState([]);
        const [editUser, setEditUser] = useState({ username: "", phone: "", email: "" });

        const dispatch = useDispatch();
        const users = useSelector(usersApiSelector);

        const [modal, setModal] = useState(false);

        useEffect(() => {
            dispatch(fetchUsersFromApiAsync());

        }, [])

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


        return (<>
            {/* {console.log("Home editing user", editUser)} */}
            <PageLayout>
                {/* <Button color="danger" onClick={toggle}>
                    Click Me
                </Button> */}
                <ModalForm modal={modal} editUser={editUser} setEditUser={setEditUser} toggle={toggle} handleSubmit={handleSubmit}/>
                {/* <TableComp users={users} toggle={toggle} handleDelete={handleDelete}/> */}
                <PaginatedItems itemsPerPage={4} items={users} toggle={toggle} handleDelete={handleDelete}/>
                
            </PageLayout>
        </>)
    }

    export default Home;