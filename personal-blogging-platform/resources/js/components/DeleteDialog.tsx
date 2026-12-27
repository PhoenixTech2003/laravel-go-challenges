import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

export default function DeleteDialog() {
    return (
        <Dialog>
            <DialogTrigger render={<Button className="btn bad">Delete</Button>} />
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>This will delete the article</DialogTitle>
                    <DialogDescription>
                        This action can not be undone
                    </DialogDescription>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    )
}