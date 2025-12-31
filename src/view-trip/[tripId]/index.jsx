

// import { db } from '@/service/firebaseConfig';
// import { doc, getDoc } from 'firebase/firestore';
// import React, { useEffect, useState } from 'react'
// import { useParams } from 'react-router-dom';
// import { toast } from 'sonner';
// // Components:
// import InfoSection from '../components/InfoSection';
// import Hotels from '../components/Hotels'; 
// import TripPlace from '../components/TripPlace';
// import Footer from '../components/Footer';

// // PDF Imports:
// import { Button } from '@/components/ui/button';
// import { FaFilePdf } from 'react-icons/fa';
// import html2canvas from 'html2canvas';
// import jsPDF from 'jspdf'; // Ab yeh multi-page handle karega

// function ViewTrip() {
//     const { tripId } = useParams();
//     const [trip, setTrip] = useState();
//     const [loading, setLoading] = useState(true);

//     const GetTripData = async () => {
//         setLoading(true); 
//         const docRef = doc(db, "AiTrips", tripId); 
//         const docSnap = await getDoc(docRef);
//         if (docSnap.exists()) {
//             console.log("Document data:", docSnap.data());
//             setTrip(docSnap.data());
//         } else {
//             console.log("No such document!");
//             toast('No trip found!')
//         }
//         setLoading(false); 
//     }

//     useEffect(() => {
//         tripId && GetTripData();
//     }, [tripId])

//     // --- UPDATED: MULTI-PAGE PDF FUNCTION ---
//     const handleShareAsPdf = () => {
//         toast.info('Generating multi-page PDF... Please wait.', { duration: 5000 });
        
//         const content = document.getElementById('trip-content'); 
//         if (!content) {
//             toast.error('Could not find content to export.');
//             return;
//         }

//         // 1. HTML ko Canvas mein badalna (Poori scrolling height capture karna)
//         html2canvas(content, { 
//             scale: 2, 
//             useCORS: true,
//             windowWidth: content.scrollWidth,
//             windowHeight: content.scrollHeight // CRITICAL: Poori height capture
//         }).then((canvas) => {
//             const imgData = canvas.toDataURL('image/png');
            
//             const pdf = new jsPDF('p', 'mm', 'a4'); 
//             const pdfWidth = pdf.internal.pageSize.getWidth();
//             const pdfHeight = pdf.internal.pageSize.getHeight(); // A4 page height
            
//             const imgHeight = (canvas.height * pdfWidth) / canvas.width; // Image height at PDF scale
//             let heightLeft = imgHeight; // Kitni height print hona baaki hai
//             let position = 0; // Y-axis ka offset
            
//             // 2. Pehla Page Add karna
//             pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
//             heightLeft -= pdfHeight;

//             // 3. Jab tak content bacha hai, tab tak naye page add karte raho
//             while (heightLeft >= 0) {
//                 // Nayi Y position calculate karo (Negative scroll)
//                 position = heightLeft - imgHeight; 
//                 pdf.addPage();
//                 pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
//                 heightLeft -= pdfHeight;
//             }

//             // 4. Save PDF
//             const tripName = trip?.userSelection?.location?.label || 'Trip';
//             pdf.save(`AI_Trip_Plan_${tripName}.pdf`);
//             toast.success('Multi-page PDF downloaded successfully!');

//         }).catch(err => {
//             console.error("PDF Generation Error:", err);
//             toast.error('Failed to generate multi-page PDF. Check console for details.');
//         });
//     }
//     // --- END UPDATED PDF FUNCTION ---

//     return (
//         <div className='p-12 md:px-25 lg:px-44 xl:px-56'>

//             {/* PDF Download Button */}
//             <div className="flex justify-center my-6">
//                 <Button 
//                     onClick={handleShareAsPdf} 
//                     disabled={loading || !trip} 
//                     className="flex items-center gap-2 px-6 py-6 text-lg bg-red-600 text-white hover:bg-red-700 disabled:bg-gray-400"
//                 >
//                     <FaFilePdf /> Download Trip as PDF
//                 </Button>
//             </div>

//             {/* Trip Content Wrapper for PDF Export */}
//             <div id="trip-content">
//                 <InfoSection trip={trip} />
//                 <Hotels trip={trip} /> 
//                 <TripPlace trip={trip} />
//             </div>

//             <Footer trip={trip} />
//         </div>
//     )
// }

// export default ViewTrip;
import { db } from '@/service/firebaseConfig';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { toast } from 'sonner';

// Components
import InfoSection from '../components/InfoSection';
import Hotels from '../components/Hotels'; 
import TripPlace from '../components/TripPlace';
import Footer from '../components/Footer';

// UI Imports
import { Button } from '@/components/ui/button';
import { FaFilePdf, FaEdit } from 'react-icons/fa';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { AI_PROMPT } from '@/constants/options';
import { chatSession } from '@/service/AIModal';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

function ViewTrip() {
    const { tripId } = useParams();
    const [trip, setTrip] = useState();
    const [loading, setLoading] = useState(true);
    
    // --- EDIT TRIP STATE ---
    const [openEditDialog, setOpenEditDialog] = useState(false);
    const [editLoading, setEditLoading] = useState(false);
    const [editFormData, setEditFormData] = useState({});

    const GetTripData = async () => {
        setLoading(true); 
        const docRef = doc(db, "AiTrips", tripId); 
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            const data = docSnap.data();
            console.log("Document data:", data);
            setTrip(data);
            // Pre-fill edit form with existing data
            setEditFormData(data.userSelection);
        } else {
            console.log("No such document!");
            toast('No trip found!')
        }
        setLoading(false); 
    }

    useEffect(() => {
        tripId && GetTripData();
    }, [tripId])


    // --- HANDLE INPUT CHANGE FOR EDIT ---
    const handleEditInputChange = (name, value) => {
        setEditFormData({
            ...editFormData,
            [name]: value
        })
    }

    // --- UPDATE TRIP FUNCTION ---
    const onUpdateTrip = async () => {
        setEditLoading(true);
        
        // 1. Generate New AI Itinerary based on edited data
        const FINAL_PROMPT = AI_PROMPT
            .replace('{location}', editFormData?.location?.label || editFormData?.location)
            .replace('{totalDays}', editFormData?.totalDays)
            .replace('{traveler}', editFormData?.traveler)
            .replace('{budget}', editFormData?.budget);

        try {
            const result = await chatSession.sendMessage(FINAL_PROMPT);
            const newTripData = JSON.parse(result.response.text());

            // 2. Update Firestore Document
            const docRef = doc(db, "AiTrips", tripId);
            await updateDoc(docRef, {
                userSelection: editFormData,
                tripData: newTripData
            });

            toast.success("Trip Updated Successfully!");
            setOpenEditDialog(false);
            GetTripData(); // Refresh data
        } catch (error) {
            console.error("Error updating trip:", error);
            toast.error("Failed to update trip.");
        } finally {
            setEditLoading(false);
        }
    }


    // --- PDF FUNCTION ---
    const handleShareAsPdf = () => {
        toast.info('Generating multi-page PDF... Please wait.', { duration: 5000 });
        const content = document.getElementById('trip-content'); 
        if (!content) { toast.error('Could not find content.'); return; }

        html2canvas(content, { scale: 2, useCORS: true, windowWidth: content.scrollWidth, windowHeight: content.scrollHeight }).then((canvas) => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4'); 
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight(); 
            const imgHeight = (canvas.height * pdfWidth) / canvas.width; 
            let heightLeft = imgHeight; 
            let position = 0; 
            
            pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
            heightLeft -= pdfHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight; 
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
                heightLeft -= pdfHeight;
            }
            const tripName = trip?.userSelection?.location?.label || 'Trip';
            
            // --- FIX: Added backticks (`) below ---
            pdf.save(AI_Trip_Plan_$,{tripName}.pdf);
            
            toast.success('PDF downloaded!');
        });
    }

    return (
        <div className='p-10 md:px-20 lg:px-44 xl:px-56'>

            {/* Buttons Section */}
            <div className="flex justify-end gap-4 my-6">
                {/* EDIT BUTTON */}
                <Button 
                    variant="outline"
                    onClick={() => setOpenEditDialog(true)} 
                    disabled={loading || !trip} 
                    className="flex items-center gap-2"
                >
                    <FaEdit /> Edit Trip
                </Button>

                {/* PDF BUTTON */}
                <Button 
                    onClick={handleShareAsPdf} 
                    disabled={loading || !trip} 
                    className="flex items-center gap-2 bg-red-600 text-white hover:bg-red-700"
                >
                    <FaFilePdf /> Download PDF
                </Button>
            </div>

            {/* Trip Content */}
            <div id="trip-content">
                <InfoSection trip={trip} />
                <Hotels trip={trip} /> 
                <TripPlace trip={trip} />
            </div>

            <Footer trip={trip} />


            {/* --- EDIT TRIP DIALOG --- */}
            <Dialog open={openEditDialog} onOpenChange={setOpenEditDialog}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Edit Trip Details</DialogTitle>
                        <DialogDescription>
                            Update your preferences. This will re-generate your itinerary using AI.
                        </DialogDescription>
                    </DialogHeader>
                    
                    <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                            <label htmlFor="days" className="text-sm font-medium">Total Days</label>
                            <Input 
                                id="days" 
                                type="number"
                                value={editFormData?.totalDays || ''}
                                onChange={(e) => handleEditInputChange('totalDays', e.target.value)}
                            />
                        </div>
                         <div className="grid gap-2">
                            <label htmlFor="budget" className="text-sm font-medium">Budget (Cheap/Moderate/Luxury)</label>
                            <Input 
                                id="budget" 
                                value={editFormData?.budget || ''}
                                onChange={(e) => handleEditInputChange('budget', e.target.value)}
                            />
                        </div>
                         <div className="grid gap-2">
                            <label htmlFor="traveler" className="text-sm font-medium">Travelers</label>
                            <Input 
                                id="traveler" 
                                value={editFormData?.traveler || ''}
                                onChange={(e) => handleEditInputChange('traveler', e.target.value)}
                            />
                        </div>
                    </div>

                    <DialogFooter>
                         <Button variant="outline" onClick={() => setOpenEditDialog(false)}>Cancel</Button>
                        <Button onClick={onUpdateTrip} disabled={editLoading}>
                            {editLoading ? <AiOutlineLoading3Quarters className="animate-spin" /> : "Update Trip"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

        </div>
    )
}

export default ViewTrip;