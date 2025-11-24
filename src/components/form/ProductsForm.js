

function ProductsForm({editItem, setEditItem, handleSubmit}){
    return (
        <>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="userName" className="form-label">Product Name</label>
                    <input type="text" className="form-control" id="userName" value={editItem?.title} onChange={(e) => setEditItem((prev) => ({ ...prev, title: e.target.value }))} />
                </div>
                <div className="mb-3">
                    <label htmlFor="phoneNo" className="form-label">Phone No</label>
                    <input type="phone" className="form-control" id="phoneNo" value={editItem?.price} onChange={(e) => setEditItem((prev) => ({ ...prev, price: e.target.value }))} />
                </div>
                {/* <div className="mb-3">
                    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" value={editItem?.email} onChange={(e) => setEditItem((prev) => ({ ...prev, email: e.target.value }))} />
                    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                </div> */}


                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </>
    )
}

export default ProductsForm;