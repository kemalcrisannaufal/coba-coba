'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../../../../components/ui/card';
import { Input } from '../../../../components/ui/input';
import { Button } from '../../../../components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '@/app/validations/auth-validation';
import { INITIAL_LOGIN_VALUE } from '@/app/constants/auth-constant';
import { useMutation } from '@tanstack/react-query';
import { signIn } from 'next-auth/react';

export default function Login() {
  const form = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: INITIAL_LOGIN_VALUE,
  });

  const handleLogin = async (payload: {
    identifier: string;
    password: string;
  }) => {
    const result = await signIn('credentials', {
      ...payload,
      redirect: false,
    });

    console.log(result);

    return result;
  };

  const { mutate } = useMutation({
    mutationKey: ['login'],
    mutationFn: handleLogin,
  });

  const onLogin = form.handleSubmit(async (data) => mutate(data));

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Login</CardTitle>
        <CardDescription>
          Don't have an account? <Link href={'/'}>Register</Link>{' '}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Form {...form}>
          <form onSubmit={onLogin} className="space-y-4">
            <FormField
              control={form.control}
              name="identifier"
              render={({ field: { ...rest } }) => (
                <FormItem>
                  <FormLabel>Identifier</FormLabel>
                  <FormControl>
                    <Input {...rest} placeholder="Identifier" />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field: { ...rest } }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input {...rest} type="password" placeholder="Password" />
                  </FormControl>
                  <FormMessage className="text-xs" />
                </FormItem>
              )}
            />

            <Button type="submit">Login</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
