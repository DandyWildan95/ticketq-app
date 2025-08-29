"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { z } from "zod";

const formSchema = z.object({
  nationality: z.string().min(2).max(20),
  destination: z.string().min(2).max(20),
  departure: z.string().min(2).max(20),
  departure_date: z.string().min(2).max(20),
});

const HeroActionSection = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      nationality: "",
      destination: "",
      departure: "",
      departure_date: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  return (
    <div className="w-full h-[28rem]">
      <div className="relative h-full w-full grid grid-cols-2">
        <Skeleton className="absolute h-full w-full rounded-none" />
        <div className="absolute border-2 h-full w-full col-span-1 col-start-2 py-4 pl-20 pr-8">
          <div className="bg-black/40 h-full rounded-2xl">
            <div className="flex flex-col px-8 py-4">
              <div className="grid grid-cols-2 gap-4">
                <Button className="bg-[#FF782C] text-[#1E1E1E] border border-[#2C67BF]">
                  One Way
                </Button>
                <Button className="text-[#757575] border border-[#2C67BF] bg-[#D9D9D9]">
                  Round Trip
                </Button>
              </div>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-2"
                >
                  <div className="my-4">
                    <FormField
                      control={form.control}
                      name="nationality"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              className="text-[#757575] border border-[#2C67BF] bg-[#FFFFFF]"
                              placeholder="Passenger Nationality"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="flex flex-col">
                    <FormField
                      control={form.control}
                      name="departure"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <span className="text-[#757575] border border-[#2C67BF] bg-[#FFFFFF] rounded-lg px-4 py-2 flex flex-col gap-0">
                              <FormLabel className="text-xs">
                                Departure
                              </FormLabel>
                              <Input
                                className="bg-transparent px-0 focus-visible:ring-0 focus-visible:ring-offset-0 border-none py-0 shadow-none"
                                placeholder="Select Departure"
                                {...field}
                              />
                            </span>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="destination"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <span className="text-[#757575] border border-[#2C67BF] bg-[#FFFFFF] rounded-lg px-4 py-2 flex flex-col gap-0">
                              <FormLabel className="text-xs">
                                Destination
                              </FormLabel>
                              <Input
                                className="bg-transparent px-0 focus-visible:ring-0 focus-visible:ring-offset-0 border-none py-0 shadow-none"
                                placeholder="Select Destination"
                                {...field}
                              />
                            </span>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="my-4">
                    <FormField
                      control={form.control}
                      name="departure_date"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <span className="text-[#757575] border border-[#2C67BF] bg-[#FFFFFF] rounded-lg px-4 py-2 flex flex-col gap-0">
                              <p className="text-xs">Departure Date</p>
                              <Input
                                className="bg-transparent px-0 focus-visible:ring-0 focus-visible:ring-offset-0 border-none py-0 shadow-none"
                                placeholder="DD / MM / YYYY"
                                {...field}
                              />
                            </span>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </form>
              </Form>

              <Button className="bg-[#FF782C] text-[#F5F5F5] border border-[#2C67BF]">
                Search
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroActionSection;
