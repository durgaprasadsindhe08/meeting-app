import axios from "axios";
import React from "react";
import { Link } from "react-router-dom";
import { useState, useRef } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { MdDelete } from "react-icons/md";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { format } from "date-fns";
import { ChevronDownIcon } from "lucide-react";

import { Calendar } from "@/components/ui/calendar";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useSelector, useDispatch } from "react-redux";
import { deleteFromImportantMeetings } from "../redux/meetingSlice";

let url =
  "https://client-development-707d8-default-rtdb.asia-southeast1.firebasedatabase.app/";

function Navbar() {
  let { items } = useSelector((state) => state.important);
  let itemsCount = items.length;
  let dispatch = useDispatch();

  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState(null);

  let inputField = useRef(null);
  let timeField = useRef(null);
  let descField = useRef(null);

  function submitData() {
    axios.post(`${url}input.json`, {
      title: inputField.current.value,
      date: date,
      time: timeField.current.value,
      desc: descField.current.value,
    }).then(() => console.log("data is submitted"));
  }

  return (
    <div className="py-5 px-2 bg-white">
      <div className="w-[90%] mx-auto flex items-center justify-between">
        <h1 className="text-xl font-semibold">Meeting</h1>

        <div className="flex gap-3 items-center">
          <Link to="/">
            <h1 className="font-semibold">Home</h1>
          </Link>


          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                Important ({itemsCount})
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>Important Meetings</DropdownMenuLabel>

                {items.length > 0 ? (
                  items.map((item) => (
                    <div
                      key={item}
                      className="flex justify-between items-center"
                    >
                      <DropdownMenuItem>{item}</DropdownMenuItem>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() =>
                          dispatch(deleteFromImportantMeetings(item))
                        }
                      >
                        <MdDelete className="text-lg hover:text-red-600" />
                      </Button>
                    </div>
                  ))
                ) : (
                  <p className="p-2">No Meetings</p>
                )}
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>


          <Sheet>
            <SheetTrigger asChild>
              <Button variant="secondary">Add Meetings</Button>
            </SheetTrigger>

            <SheetContent>
              <SheetHeader>
                <SheetTitle>Add Meeting</SheetTitle>
                <SheetDescription>
                  Fill details and save your meeting
                </SheetDescription>
              </SheetHeader>

              <div className="grid gap-6 px-4 mt-4">
  
                <div className="flex items-center gap-2">
                  <Label>Title</Label>
                  <Input
                    ref={inputField}
                    maxLength={15}
                    placeholder="Meeting Title..."
                  />
                </div>

     
                <div className="flex items-center gap-2">
                  <Label>Desc</Label>
                  <Input
                    ref={descField}
                         maxLength={30}
                    placeholder="Meeting Description..."
                  />
                </div>

        
                <FieldGroup className="mx-auto max-w-xs flex-row">
                  <Field>
                    <FieldLabel>Date</FieldLabel>

                    <Popover open={open} onOpenChange={setOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-32 justify-between"
                        >
                          {date ? format(date, "PPP") : "Select date"}
                          <ChevronDownIcon />
                        </Button>
                      </PopoverTrigger>

                      <PopoverContent className="p-0">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={(date) => {
                            setDate(date);
                            setOpen(false);
                          }}
                        />
                      </PopoverContent>
                    </Popover>
                  </Field>

                  <Field>
                    <FieldLabel>Time</FieldLabel>
                    <Input
                      type="time"
                      ref={timeField}
                      step="1"
                      defaultValue="10:30:00"
                      
                    />
                  </Field>
                </FieldGroup>
              </div>

              <SheetFooter className="mt-5">
                <Button onClick={submitData}>Save changes</Button>

                <SheetClose asChild>
                  <Button variant="outline">Close</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}

export default Navbar;