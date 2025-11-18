import { useEffect, useState, type ChangeEvent, type MouseEvent } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Button, displayNext, getFilteredList, type User } from "./appUtils";

function App() {
	const [users, setUsers] = useState<User[]>([]);
	const [filteredName, setFilteredName] = useState<string>("");
	const [detailedUser, setDetailedUser] = useState<User>();
	const [page, setPage] = useState<number>(1);

	useEffect(() => {
		fetch("https://jsonplaceholder.typicode.com/users")
			.then((res) => res.json())
			.then((data: User[]) => setUsers(data));
	}, []);

	const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
		setFilteredName(e?.target?.value);
	};

	const handleClick = (user: User, e: MouseEvent<HTMLButtonElement>) => {
		setDetailedUser(user);
	};

	const handleButton = (buttoneType: Button, e: MouseEvent<HTMLButtonElement>) => {
		buttoneType === Button.NEXT ? setPage(page+1) : setPage(page-1);
	};

	const filteredList = getFilteredList(users, filteredName, page);

  console.log("Test:next", displayNext(users, filteredName, page))

	return (
		<>
			<div>
				<h1>Users</h1>
			</div>
			<div>
				<label>Filter Users: </label>
				<input type="text" onChange={handleChange} />
			</div>
			<div>
        {detailedUser && (
          <span>
					<h3>{detailedUser?.name} | {detailedUser?.email} | {detailedUser?.phone}</h3>
				</span>
        )}
				
				<ul>
					{filteredList.map((user) => (
						<li>
							<button name="userDetail" onClick={(e) => handleClick(user, e)} value={user.id}>
								{user.name} | {user.email}
							</button>
						</li>
					))}
				</ul>
			</div>
      {page !== 1 && (
        <button name="back" value={page} onClick={(e) => handleButton(Button.BACK, e)}>
				Back
			</button>
      )}
			
      {displayNext(users, filteredName, page) && (
        <button name="next" value={page} onClick={(e) => handleButton(Button.NEXT, e)}>
				Next
			</button>
      )}
			
		</>
	);
}

export default App;
