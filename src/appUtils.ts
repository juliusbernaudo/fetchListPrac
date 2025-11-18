
export enum Button {
    BACK = "back",
    NEXT = "next",
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
}

export const getFilteredList = (users: User[], filteredName: string, page: number) => {
    return filteredName ? users.filter((user) => user.name.includes(filteredName))
    .filter((user, index) =>   index < page*5 && index >= (page-1)*5) 
    : users.filter((user, index) =>   index < page*5 && index >= (page-1)*5)
}

export const displayNext = (users: User[], filteredName: string, page: number) => {
    return filteredName ? page < Math.ceil(users.filter((user) => user.name.includes(filteredName)).length / 5)
    : page < Math.ceil(users.length / 5)
}