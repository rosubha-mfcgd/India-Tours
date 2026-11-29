import { NavLink , useLocation,useNavigate } from "react-router-dom";
import '../../styles/Navbar.css';
import '../../styles/Cards.css';
import '../../styles/sidebar.css';
import '../../styles/showHotels.css';
import '../../styles/searchbar.css';
import { ArrowLeft } from 'react-bootstrap-icons';
import { useEffect, useState, useContext } from "react";
import failure_animation from '../Assets/images/failure_animation.gif';
import {
    
    Box,
    Card,
    Grid,
    Link,
    Typography,
     Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    Button,
    CardMedia,
    CardContent,
    Collapse,
    CircularProgress
  } from "@mui/material";
 
import { getCategories,updateAsFavorite,getImageById,getRecommendedTours,
  searchHotelsForSearchParam
} 
from "../admin/admin";
import { useDeviceType } from '../admin/checkDeviceType';
import { NavContext } from '../navigationContext/navigationContext';

import FavoriteIcon from '@mui/icons-material/Favorite';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SearchBar from "./searchBar";
import FilterHeader from "./filterHeader";
const PersonalTrip = ({access_token,setShowCategories,cityList}) =>{
    
     const [searchData, setSearchData] = useState({ selectedDest: '',
        startDate: '',
        endDate: '',touristCount:'', childtouristCount:'', rating: ''
      });
        const [showHotel,setShowHotel] = useState(false);
         const [dataList,setDataList] = useState([]);
        const [loading,setLoading] = useState(false);
        const [showSearchBar,setShowSearchBar] = useState(true);
        const [ascendingRoomAvailabilitySearch,
          setAscendingRoomAvailabilitySearch] = useState(true);
        const [ascendingPriceSearch,
          setAscendingPriceSearch] = useState(true);
        const [ascendingRatingSearch,
          setAscendingRatingSearch] = useState(true);
      
        const [hotelList, setHotelList] = useState([]);
        const [checkinDate, setCheckinDate] = useState('');
        const [checkoutDate, setCheckoutDate] = useState('');
        const [searchMessage, setSearchMessage] = useState('');
        
        const [dialogOpen, setDialogOpen] = useState(false);
        const[displayErrorDialog,setDisplayErrorDialog] = useState(false);
        const linkColumns = [
  
      { label: 'Pricing'},
      { label: 'Available Rooms' },
      { label: 'Ratings' },
      { label: 'Cancellation Allowed?' },
    ];
        const deviceType = useDeviceType();

        const resetSearch = (e)=>{
          console.log('here...')
            setSearchMessage('');
            setShowSearchBar(true);
            setHotelList([]);
        }

        const formSearchData = (dataFromSearchComp)=>{
           console.log('searchData is..',dataFromSearchComp) 
          setSearchData(dataFromSearchComp);
           
        }
        //Filter by price
        const filterByPrice = (hotelList) =>{
         console.log('Filter by Price...')
        }

        const backToSearch = () =>{
            setSearchMessage('');
            setShowSearchBar(true);
            setHotelList([]);
        }


        //Filter by ratings
        const filterByRating = () =>{
           if(ascendingRatingSearch){
              hotelList.sort((a,b)=>b.stars-a.stars)
              setAscendingRatingSearch(false)
          }else{
            hotelList.sort((a,b)=>a.stars-b.stars)
            setAscendingRatingSearch(true)
          }
        }
        //Filter by available rooms
        const filterByAvailableRooms = () =>{
           if(ascendingRoomAvailabilitySearch){
            hotelList.sort((a,b)=>b.roomcount-a.roomcount)
            setAscendingRoomAvailabilitySearch(false)
          }else{
            hotelList.sort((a,b)=>a.roomcount-b.roomcount)
            setAscendingRoomAvailabilitySearch(true)
          }
        }
        //Filter for finding hotels that allows cancellation
        const filterByCancellationAllowed = () =>{
          console.log('Filter by Cancellation...')
        }

        // //Opens or close the dialog box for error message validations
        // const handleClickOpenOrClose = () => {
        
        //       setDialogOpen(!dialogOpen);
        //       if(!dialogOpen)
        //       {
        //         setDisplayErrorDialog(false);
        //       }
        //   };
       
       useEffect (()=>{
            cityList.push({value:0,label:'Choose your city'})
             // 1. Transform the entire array at once using .map()
                const formattedCities = cityList.map((city) => ({
                    value: city._id,
                    label: city.name
                }));
                 // 2. Set the state once with the complete array
            setDataList(formattedCities);
           },[cityList]);

           useEffect(()=>{
               console.log('search Message in useEffect...',searchMessage)
                setDialogOpen(true);
                  
                
           },[searchMessage])

           useEffect (()=>{
            console.log('useeffect invoked here...',searchData.selectedDest,
              searchData.startDate,searchData.endDate,searchData.touristCount,
              searchData.childtouristCount,searchData.rating);
              
              if(searchData.selectedDest && searchData.startDate && 
                searchData.endDate && searchData.touristCount && 
                searchData.childtouristCount && searchData.rating
               )
               {
                  setCheckinDate((searchData.startDate).format("DD-MM-YYYY"));
                  setCheckoutDate((searchData.endDate).format("DD-MM-YYYY"));
                  console.log('checkin date', (searchData.startDate).format("DD-MM-YYYY"))
                  console.log('checkout date', (searchData.endDate).format("DD-MM-YYYY"))
                
                let req_data = {"travelDestination": searchData.selectedDest.label,
                  "checkInDate": (searchData.startDate).format("YYYY-MM-DD"),
                   "checkOutDate":(searchData.endDate).format("YYYY-MM-DD"),
                  "noOfTourists":searchData.touristCount.value,
                  "childTourists": searchData.childtouristCount.value,
                  "hotelrating": searchData.rating.value
                }
                console.log('req Data is...',req_data);
                let mounted = true;

            const timer = setTimeout(() =>{
              const fetchHotelsBySearchCriteria = async (searchdata) =>{
                
                 let hotelsearchResult =  await searchHotelsForSearchParam(searchdata);
                  
                  if(hotelsearchResult && Array.isArray(hotelsearchResult))
                  {
                      console.log('hotelsearchResult...',hotelsearchResult);
                    setHotelList(hotelsearchResult);
                    setLoading(false);
                    setShowSearchBar(false)
                                      
                  }else{
                     console.log('hotelsearchResult...',hotelsearchResult);
                    setLoading(false);
                    //setShowSearchBar(false);
                    setSearchMessage(hotelsearchResult.searchMessage);
                    
                 }
                
              };
            if(hotelList && hotelList.length===0)
                {
                    setLoading(true)
                    fetchHotelsBySearchCriteria(req_data);
                }
            
            },300);
          return () => {
            mounted = false; // Set flag to false on cleanup
            clearTimeout(timer); // Clean up the timer
          };
            }else{

            }},
            [searchData]);
    return (
      <div className="navbar">
      
           <div>
            
         <div className="navbar-grid">
            {
              loading ? 
                ( 
                    <Box className="searchbar-box">
                    <CircularProgress/>
                  </Box>):
        <div className="searchbar">
            {
            dataList && dataList.length>0 && 
              showSearchBar &&
            <SearchBar access_token={access_token} dataList={dataList} 
            prepareSearchData={formSearchData}/>
            }
           
           
             {

           hotelList && Array.isArray(hotelList)  && hotelList.length>0 && !showSearchBar &&
             
             <FilterHeader access_token={access_token} linkColumns={linkColumns} 
                filterByPrice={filterByPrice} filterByRating={filterByRating} 
                filterByAvailableRooms = {filterByAvailableRooms}
                filterByCancellationAllowed = {filterByCancellationAllowed}
                backToSearch = {backToSearch}
            />
           
            }
             {
            searchMessage && 
            (
              <div role="alert" style={{ color: '#842029', backgroundColor: '#f8d7da', 
                padding: '12px', borderRadius: '4px' , width:'100%'}}>
                   <Typography variant="body2" color="text.secondary" sx={{whiteSpace: 'pre-wrap'}}>
                  {searchMessage}
                  </Typography>
               </div>
               )
            }
          {

           hotelList && Array.isArray(hotelList)  && hotelList.length>0 
           && !showSearchBar &&   
         <div>
          
            <Box
              sx={{
                display: 'grid',
                // 1 col on mobile, 2 on small tablets, 3 on medium, max 5 on desktop
                gridTemplateColumns: {
                  xs: '1fr',
                  sm: 'repeat(2, 1fr)',
                  md: 'repeat(3, 1fr)',
                  lg: 'repeat(5, 1fr)',
                },
                gap: 2.5, // Uniform horizontal & vertical gap between cards
      }}>
            
        {
          hotelList && Array.isArray(hotelList)  && hotelList.length>0 && 
            hotelList.map((item) => (
               
              <div>
                 <Card className="navbar-card" sx={{ marginBottom: 2 }}
                     >
                           <CardMedia component= "img"  height="60"
                              image = {item.main_photo} 
                              alt={item.thumbnail} 
                              style={{ cursor: 'pointer' }} 
                     />
                 <CardContent>
                  <Typography gutterBottom variant="body1" component="div" 
                        sx={{whiteSpace: 'pre-wrap'}}>
                {item.name}
              </Typography>
              
              <Typography variant="body2" color="text.secondary" sx={{whiteSpace: 'pre-wrap'}}>
                Hotel Rating - {item.stars}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{whiteSpace: 'pre-wrap'}}>
                Rooms available - {item.roomcount}
              </Typography>
              </CardContent>
              <button type="submit" className="button"  
                style={{ cursor: 'pointer',backgroundColor: '#8a77f8ff',color:'#0c0c0fff'}}>
                        Click to View</button>
              </Card>
                      
              </div>
              
            ))
            
        }
        
       </Box>
       </div>
      }
        </div>

        }
            
        </div>
    </div>
    </div>
    )
    }
export default PersonalTrip;