import { Table, Button } from "reactstrap"

const TableComp = ({data, toggle, handleDelete ,isproduct}) => {
    // console.log('iaa',isproduct);
    return (<>
        <Table >
            <thead>
                <tr>
                    <th>
                     { isproduct ? " product Data" : "User Data"}
                    </th>
                    <th>
                     { isproduct? "Product Name": "User Name"}   
                    </th>
                    <th>
                       {isproduct? "Price": "Phone"} 
                    </th>
                    <th>
                        {isproduct? "Category":"Email"}
                    </th>
                    <th>
                        Edit
                    </th>
                    <th>
                        Delete
                    </th>
                </tr>
            </thead>
            <tbody>

                {data?.map((user, id) => {
                    return (
                        <tr key={user.id}>
                            <th scope="row">
                                {user.id}
                            </th>
                            <td>
                                {user.username || user.title}
                            </td>
                            {/* <td>
                                        {user.name}
                                    </td> */}
                            <td>
                                {user.phone || `${user.price}$`}
                            </td>
                            <td>
                                {user.email || user.category || "Product"}
                            </td>

                            <td >
                                <Button
                                    color="primary"
                                    size="sm"
                                    outline
                                    onClick={() => { toggle(user.id) }}
                                >
                                    edit
                                </Button>
                            </td>
                            <td >
                                <Button
                                    color="danger"
                                    size="sm"
                                    outline
                                    onClick={() => handleDelete(user.id)}
                                >
                                    Delete
                                </Button>
                            </td>
                        </tr>
                    )
                })}
            </tbody>
        </Table>
    </>)
}

export default TableComp;