import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Body from "./components/Body";
import CurrentImage from "./components/works/CurrentImage";

const App = () => {
  const appRouter = createBrowserRouter([
    { path: "/", element: <Body /> },
    { path: "/home", element: <Body /> },
    { path: "/:id", element: <CurrentImage /> },
  ]);
  return (
    <>
      <RouterProvider router={appRouter} />
    </>
  );
};

export default App;
