// Import the UPI QR library
import QRCode from 'react-qr-code';
import '../../styles/bookingForm.css';
import { useEffect, useState} from "react";
import {validateInitBookingData} from "../admin/utility";
import { useDeviceType } from '../admin/checkDeviceType';
import failure_animation from '../Assets/images/failure_animation.gif';
import {validateMobile,validateAadhar } from "../admin/admin";
import { styled } from '@mui/material/styles';
import {
    TextField,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    Box,
    TableRow,
    IconButton,
    Collapse,
    OutlinedInput,
    Typography,
    FormControl,  
    Input,
    Switch,
    Select,
    InputLabel,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
    MenuItem,
    CircularProgress
  } from "@mui/material";
  import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
  import ChevronRightIcon from '@mui/icons-material/ChevronRight';
  import { NavContext } from '../navigationContext/navigationContext';
  
const CreateBooking = ({ isOpen, onClose,prepareBookingData,bookingData }) => {
  
  const [touristData, setTouristData] = useState({
    name: '',
    email: '',
    mobile: '',
    aadhar: '',
    ageGroup: '',
    gender: ''
  });
 const[displayErrorDialog,setDisplayErrorDialog] = useState(false);
 // 1. Manage the collapsed state
  const [isCollapsed, setIsCollapsed] = useState(false);
 const [showAadhar,setShowAadhar] = useState(false);   
 const[errorMessage,setErrorMessage] = useState('');
 const [dialogOpen, setDialogOpen] = useState(false);
const [ageGrpFlag,setAgeGrpFlag] = useState(false);
const [loading, setLoading] = useState(false);

 const deviceType = useDeviceType();
 const touristNo = bookingData.length+1;
 //Update the booking payload with fields for each tourist
    const updateBooking = async(event) =>{
      
    const { name, value, type, checked } = event.target;
        
    if(name === 'ageGroup' && value === 'Minor')
    {
       setAgeGrpFlag(true);
    }
    else{
        setAgeGrpFlag(false);
      }
     setTouristData(prevData=>({
        ...prevData,
        [name]: type === 'checkbox' ? checked : value,
      }));
      if(touristData)
      {
        console.log('tourist data....',touristData)
        
      }
    }
  //Opens or close the dialog box for error message validations
   const handleClickOpenOrClose = () => {
        
        setDialogOpen(!dialogOpen);
        if(!dialogOpen)
        {
           // setBookingId('');
            //setBookingUpdateId('');
            //setDisable(true)
             setDisplayErrorDialog(false);
         // setDialogOpen(false);
        }
    };

     //Validate the booking data
    const validateFields= async() =>{
       let errMsg = null;
       
                 console.log('booking to be validated....',touristData)
              errMsg =  await validateInitBookingData(touristData);
              if(errMsg)
                {
                  return errMsg;
                }
                else{
                    let req_mobile_data = {"mobile":touristData.mobile};
                    console.log('request data...',req_mobile_data);

                    let isMobileValid = await validateMobile(req_mobile_data);
                    let isAadharValid = false;
                    if(showAadhar)
                    {
                       let req_aadhar_data = {"aadhaar_number":touristData.aadhar};
                       console.log('request data...',req_aadhar_data);
                        isAadharValid = await validateAadhar(req_aadhar_data); 
                    }
                    if(isMobileValid)
                    {
                      console.log('is Mobile Valid...',isMobileValid);
                      let user_exists = isMobileValid.userExists;
                      if(!user_exists)
                      {
                          console.log('Cannot validate by mobile');
                          errMsg = 'This mobile number cannot be verified. You can also opt for aadhar verification';
                          setShowAadhar(true);
                          return errMsg;
                      }else{
                        console.log('Mobile number '+touristData.mobile+ 'is linked to Aadhar and valid');
                          return null;
                      }
                    }else {

                      if(showAadhar && isAadharValid)
                      {                   
                          console.log('is Aadhar Valid...',isAadharValid);
                          let user_exists = isAadharValid.userExists;
                          
                          if(!user_exists)
                            {
                                console.log('Cannot validate by aadhar');
                                errMsg = 'You cannot be validated by your Aadhar number.';
                                setShowAadhar(true);
                                return errMsg;
                            }
                          
                      }
                      else{
                      errMsg = 'Invalid mobile Number and Aadhar number provided';
                        return errMsg;
                      }
                      }
               }
                             
    }

//This function will add tourist bookings
const addTourist = async() =>{
    console.log('tourist data in addtourist...',touristData)
    if(touristData)
    {
      setLoading(true);
         let errMsg =  await validateFields();
         if(errMsg)
          {
            setErrorMessage(errMsg);
            setDisplayErrorDialog(true)
            setDialogOpen(true);
            setLoading(false);
            
          }else{
             prepareBookingData(touristData);
          
             if(touristData && touristData.length>0)
              {
                
                console.log('bookingdata...',touristData);
                
              }
          setLoading(false);
      }
    }
}
useEffect(()=>{
   
    setTouristData({ name: '', email: '', mobile: '',aadhar: '', ageGroup: '',gender: ''})
},[touristNo])

  if (!isOpen) return null;
  return (
    
   <div  className="modal-overlay">
      <div className={deviceType === 'mobile' ? "modal-content-mobile" : "modal-content-mobile"}>
        <div>
            {displayErrorDialog &&
        (
        <Dialog
        open={dialogOpen}
        onClose={handleClickOpenOrClose}
        aria-labelledby="dialog-title"
        aria-describedby="dialog-description"
      >
        <DialogTitle id="dialog-title">Error Message</DialogTitle>
        <DialogContent>
           
          <DialogContentText id="dialog-description">
          
          {errorMessage}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClickOpenOrClose}>Cancel</Button>
          <Button onClick={handleClickOpenOrClose} autoFocus>
           OK
          </Button>
          {dialogOpen &&(
          <img src={failure_animation} alt="" width="40" height="40"/>)}
        </DialogActions>
      </Dialog>
    )
    }
    
             <TableContainer sx={{boxShadow: 'none'}}>
                
                <Table>
                  <TableBody>
                     <TableRow>
                        <TableCell>
                            <Typography variant="body2" color="text.secondary" 
                        sx={{whiteSpace: 'pre-wrap'}}>
                        Add Details for Tourist# {touristNo}
                        </Typography>
                        </TableCell>
                        </TableRow>
                     <TableRow>
                        <TableCell>
                            <FormControl variant="outlined">
                         
                            <InputLabel htmlFor="component-outlined"
                            >Name</InputLabel>
                            <OutlinedInput id="name" name="name" 
                            value={touristData.name} 
                            inputProps={{
                                maxLength: 20,
                            }}
                             sx={{
                              backgroundColor: 'rgba(109, 101, 101, 0.53)' ,
                             borderRadius: 50, // Fully rounded (pill shape)
                             width: '500px',
                            }}
                            onChange = {updateBooking}
                            /> 
                            </FormControl>
                             </TableCell>
                             </TableRow>
                            
                            <TableRow>
                             <TableCell>
                              <FormControl  variant="outlined" sx={{ borderRadius: '20px' }} fullWidth> 
                                  <InputLabel 
                                        style={{ color: '#0c0000ff' }} 
                                        variant="outlined" >Age Group</InputLabel>               
                                <Select
                                  labelId="select-label"
                                  id="ageGroup" name="ageGroup"
                                  label="ageGroup"
                                  value={touristData.ageGroup} sx={{ borderRadius: 'inherit',
                                    backgroundColor: 'rgba(109, 101, 101, 0.53)', width:'50%'
                                    }} onChange = {updateBooking} fullWidth
                                  >
                                  <MenuItem value={"Minor"}>Minor(Age &lt;18 yrs.)</MenuItem>
                                  <MenuItem value={"Adult"}>Adult(Age &gt;18 && (&lt;60) yrs.)</MenuItem>
                                  <MenuItem value={"SeniorCitizen"}>Senior Citizen(Age &gt;60 yrs.)</MenuItem>
                                </Select>
                              </FormControl>
                            </TableCell>
                            </TableRow>
                            {!ageGrpFlag &&
                             (<TableRow>
                             <TableCell>
                              <FormControl>
                                
                            <InputLabel 
                            style={{ color: '#0c0000ff', }} 
                            variant="outlined">Email</InputLabel>
                            <OutlinedInput id="email" name="email" 
                             value={touristData.email}  inputProps={{
                                  maxLength: 50,
                                }}
                              sx={{
                             backgroundColor: 'rgba(109, 101, 101, 0.53)' ,
                             borderRadius: 50, // Fully rounded (pill shape)
                             width: '500px'
                              }}
                              onChange = {updateBooking}
                            />
                            </FormControl>
                                 </TableCell>
                                 </TableRow>)}

                             {!ageGrpFlag &&
                                 (<TableRow> 
                                   <TableCell>
                               <FormControl style={{ marginLeft: 5 }}>
                               
                            <InputLabel 
                            style={{ color: '#0c0000ff' }} 
                            variant="outlined">Mobile</InputLabel>
                            <OutlinedInput id="mobile" name="mobile" 
                            value={touristData.mobile}  inputProps={{
                             maxLength: 10,
                               }}  sx={{
                              backgroundColor: 'rgba(109, 101, 101, 0.53)' ,
                             borderRadius: 50, // Fully rounded (pill shape)
                             width: '500px'
                              }}
                              onChange = {updateBooking}
                               />
                                </FormControl>
                                  {
                                       loading &&
                                      (
                                         <CircularProgress/>
                                       )
                                  }
                                </TableCell>
                        {showAadhar &&  (
                                  <TableCell>
                                    <strong> OR </strong>
                               <FormControl style={{ marginLeft: 5 }}>
                               
                            <InputLabel 
                            style={{ color: '#0c0000ff' }} 
                            variant="outlined">Aadhar Number</InputLabel>
                            <OutlinedInput id="aadhar" name="aadhar" 
                            value={touristData.aadhar}  inputProps={{
                             maxLength: 10,
                               }}  sx={{
                              backgroundColor: 'rgba(109, 101, 101, 0.53)' ,
                             borderRadius: 50, // Fully rounded (pill shape)
                             width: '500px'
                              }}
                              onChange = {updateBooking}
                               />
                                </FormControl>
                                </TableCell>
                                )}
                                <TableCell>
                                  <Box 
                                  sx={{ display: 'flex', alignItems: 'flex-start', position: 'relative' }}>
                                   <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            left: -20,
            top: 20,
            zIndex: 1300,
            bgcolor: 'primary.main',
            color: 'white',
            '&:hover': { bgcolor: 'primary.dark' },
            boxShadow: 2,
          }}
          size="small"
        >
          {isCollapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
        </IconButton></Box>
                                </TableCell>
                                </TableRow>)}
  
                                  <TableRow>
                 <TableCell>
                  <FormControl  variant="outlined" sx={{ borderRadius: '20px' }} fullWidth> 
                        <InputLabel 
                            style={{ color: '#0c0000ff' }} 
                            variant="outlined" >Gender</InputLabel>              
                    <Select  sx={{ borderRadius: 'inherit',
                    backgroundColor: 'rgba(109, 101, 101, 0.53)', width:'50%' }}
                     labelId="select-label"
                      id="gender" name="gender"
                      label="gender"
                       value={touristData.gender} onChange = {updateBooking} 
                       >
                      <MenuItem value={"Select"}>Select</MenuItem>
                      <MenuItem value={"Male"}>Male</MenuItem>
                      <MenuItem value={"Female"}>Female</MenuItem>
                    </Select>
                  </FormControl>
                  </TableCell>
                  </TableRow>
                  </TableBody>
                  </Table>
                  </TableContainer>
                  <div className="button-container-2">
          <div className='submit-container'>
        <button onClick={addTourist} class="button">Add Tourist</button>
        </div>
      </div>
      </div>
       
      </div>
    </div>
   
  );
};

export default CreateBooking;