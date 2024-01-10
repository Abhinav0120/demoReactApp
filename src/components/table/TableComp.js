import { Table, Button } from "reactstrap"

const TableComp = ({users, toggle, handleDelete }) => {
    return (<>
        <Table >
            <thead>
                <tr>
                    <th>
                        Users Data
                    </th>
                    <th>
                        User Name
                    </th>
                    {/* <th>
                                Full Name
                            </th> */}
                    <th>
                        Phone
                    </th>
                    <th>
                        Email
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

                {users?.map((user, id) => {
                    return (
                        <tr key={user.id}>
                            <th scope="row">
                                {user.id}
                            </th>
                            <td>
                                {user.username}
                            </td>
                            {/* <td>
                                        {user.name}
                                    </td> */}
                            <td>
                                {user.phone}
                            </td>
                            <td>
                                {user.email}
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