import {Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap'


const ModalForm = ({modal, toggle, children}) => {
    return (<>
        <Modal isOpen={modal} toggle={toggle}>
            <ModalHeader toggle={toggle}>Modal title</ModalHeader>
            <ModalBody>                
                {children}
                {/* <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label htmlFor="userName" className="form-label">User Name</label>
                        <input type="text" className="form-control" id="userName" value={editItem?.username} onChange={(e) => setEditItem((prev) => ({ ...prev, username: e.target.value }))} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="phoneNo" className="form-label">Phone No</label>
                        <input type="phone" className="form-control" id="phoneNo" value={editItem?.phone} onChange={(e) => setEditItem((prev) => ({ ...prev, phone: e.target.value }))} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                        <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={editItem?.email} onChange={(e) => setEditItem((prev) => ({ ...prev, email: e.target.value }))} />
                        <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                    </div>


                    <button type="submit" className="btn btn-primary">Submit</button>
                </form> */}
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