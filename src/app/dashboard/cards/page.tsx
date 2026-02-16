"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"; // adjust path to where you saved it
import { useForm } from "react-hook-form";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function DashboardCard() {
  const form = useForm({ defaultValues: { email: "" } });
  return (
    <main className="w-full flex flex-col gap-[20px]">
      <section className="w-full grid grid-cols-3 gap-[10px]">
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Loan Overview</CardTitle>
            <CardDescription>
              Current balance and repayment details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Balance: $12,500</p>
            <p className="text-sm">Next Payment: Feb 15, 2026</p>
          </CardContent>
          <CardFooter>
            <button className="px-4 py-2 bg-primary border border-gray-500 rounded-md">
              Manage Loan
            </button>
          </CardFooter>
        </Card>

        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Loan Overview</CardTitle>
            <CardDescription>
              Current balance and repayment details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Balance: $12,500</p>
            <p className="text-sm">Next Payment: Feb 15, 2026</p>
          </CardContent>
          <CardFooter>
            <button className="px-4 py-2 bg-primary border border-gray-500 rounded-md">
              Manage Loan
            </button>
          </CardFooter>
        </Card>

        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Loan Overview</CardTitle>
            <CardDescription>
              Current balance and repayment details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Balance: $12,500</p>
            <p className="text-sm">Next Payment: Feb 15, 2026</p>
          </CardContent>
          <CardFooter>
            <button className="px-4 py-2 bg-primary border border-gray-500 rounded-md">
              Manage Loan
            </button>
          </CardFooter>
        </Card>

        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Loan Overview</CardTitle>
            <CardDescription>
              Current balance and repayment details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Balance: $12,500</p>
            <p className="text-sm">Next Payment: Feb 15, 2026</p>
          </CardContent>
          <CardFooter>
            <button className="px-4 py-2 bg-primary border border-gray-500 rounded-md">
              Manage Loan
            </button>
          </CardFooter>
        </Card>

        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Loan Overview</CardTitle>
            <CardDescription>
              Current balance and repayment details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Balance: $12,500</p>
            <p className="text-sm">Next Payment: Feb 15, 2026</p>
          </CardContent>
          <CardFooter>
            <button className="px-4 py-2 bg-primary border border-gray-500 rounded-md">
              Manage Loan
            </button>
          </CardFooter>
        </Card>

        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Loan Overview</CardTitle>
            <CardDescription>
              Current balance and repayment details
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Balance: $12,500</p>
            <p className="text-sm">Next Payment: Feb 15, 2026</p>
          </CardContent>
          <CardFooter>
            <button className="px-4 py-2 bg-primary border border-gray-500 rounded-md">
              Manage Loan
            </button>
          </CardFooter>
        </Card>
      </section>

      <section className="w-full">
        <Form {...form}>
          <form onSubmit={form.handleSubmit((data) => console.log(data))}>
            <div className="grid grid-cols-2 gap-[10px]">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your email" {...field} />
                    </FormControl>
                    <FormDescription>
                      We’ll use this email to contact you.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your email" {...field} />
                    </FormControl>
                    <FormDescription>
                      We’ll use this email to contact you.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your email" {...field} />
                    </FormControl>
                    <FormDescription>
                      We’ll use this email to contact you.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your email" {...field} />
                    </FormControl>
                    <FormDescription>
                      We’ll use this email to contact you.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit">Save</Button>
          </form>
        </Form>
      </section>
    </main>
  );
}
