import { Button } from "@/components/ui/button";
import { ArrowLeft} from "lucide-react";

const CustomTime = () => {
    return (
        <div className="p-5">
            <div className="mb-10 flex justify-between items-center text-md font-bold">
                <div className="flex items-center gap-5">
                    <Button variant="ghost" size="icon" className="w-fit"><ArrowLeft strokeWidth={3} /></Button> Custom Time
                </div>
            </div>
            
        </div>
    )
}

export default CustomTime
