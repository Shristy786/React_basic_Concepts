import './App.css';
import { ThemeProvider } from './UseContext/Context/ThemeProvider';
import ContentComponent from './UseContext/Components/ContentComponent';





function App() {
   const userInfo={username:"Admin" ,isAdmin:"true"}
  return (
   <div>
    {/* <Profile/> */}
    {/* <Gallery/> */}
    {/* <PackagingList/> */}
    {/* <DrinkList/> */}
    {/* <List/> */}
   {/* <RecipeList/> */}
   {/* <Button/> */}
   {/* <LightSwitch/> */}
   {/* <Toolbar/> */}
   {/* <SculptureList/> */}
   {/* <Form/> */}
   {/* <RequestTracker/> */}
   {/* <List/> */}
   {/* <ShoppingCart/> */}

   {/* For Context Example 1 */}
     {/* <UserInfoContext.Provider value={userInfo}>
         <BlogPage/>
     </UserInfoContext.Provider> */}
      {/* For Context Example 1 */}


  {/* For Context Example 2*/}
      <ThemeProvider >
            <ContentComponent/>
      </ThemeProvider>
        {/* For Context Example 2*/}

   </div>
  );
}

export default App;
