import { BrowserRouter, Route, Routes } from "react-router-dom";
import RegaisterPage from "./Pages/RegisterPage";
import { Toaster } from "react-hot-toast";
import HomePage from "./Pages/HomePage";
import ShopPage from "./Pages/ShopPage";
import LoginPage from "./Pages/LoginPage";
import AdminPage from "./Pages/AdminPage";


export default function App() {
	return (
		<div className="w-full h-dvh ">
			<Toaster/>
			<BrowserRouter>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/admin" element={<AdminPage />} />
					<Route path="/login" element={<LoginPage />} />
					<Route path="/register" element={<RegaisterPage />} />
					<Route path="/shop" element={<ShopPage />} />




				</Routes>
			</BrowserRouter>
		</div>
	)
}
