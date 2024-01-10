import {Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'


const ModalForm = ({modal, editUser, setEditUser, toggle, handleSubmit}) => {
    return (<>
        <Modal isOpen={modal} toggle={toggle}>
            <ModalHeader toggle={toggle}>Modal title</ModalHeader>
            <ModalBody>
                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label htmlFor="userName" className="form-label">User Name</label>
                        <input type="text" className="form-control" id="userName" value={editUser?.username} onChange={(e) => setEditUser((prev) => ({ ...prev, username: e.target.value }))} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="phoneNo" className="form-label">Phone No</label>
                        <input type="phone" className="form-control" id="phoneNo" value={editUser?.phone} onChange={(e) => setEditUser((prev) => ({ ...prev, phone: e.target.value }))} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={editUser?.email} onChange={(e) => setEditUser((prev) => ({ ...prev, email: e.target.value }))} />
                        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                    </div>


                    <button type="submit" className="btn btn-primary">Submit</button>
                </form>
            </ModalBody>
            <ModalFooter>
                {/* <Button color="primary" onClick={toggle}>
                            Do Something
                        </Button>{' '} */}
                <Button color="secondary" onClick={toggle}>
                    Cancel
                </Button>
            </ModalFooter>
        </Modal>
    </>)
}

export default ModalForm;