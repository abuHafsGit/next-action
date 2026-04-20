
export const addUser = async (fromdata) => {
    'use server'
    const name = fromdata.get('name')
    console.log(name)
}