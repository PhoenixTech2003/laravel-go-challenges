import { router } from "@inertiajs/react";
import { Button } from "./ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";

export default function DeleteDialog({ id }: { id: string }) {
    function DeletePost() {
        router.delete(`/articles/${id}`)
    }
    return (
        <Dialog>
            <DialogTrigger render={<Button className="btn bad">Delete</Button>} />
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>This will delete the article</DialogTitle>
                    <DialogDescription>
                        This action can not be undone, Are you sure you want to continue
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <DialogClose render={<Button variant={"outline"}>Cancel</Button>} />
                    <Button variant={"destructive"}>Delete</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}