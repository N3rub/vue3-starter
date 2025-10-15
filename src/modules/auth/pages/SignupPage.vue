<script lang="ts">
</script>

<script setup lang="ts">
import {
  Card,
  CardContent,
  CardDescription, CardFooter,
  CardHeader,
  CardTitle
} from "@/shared/components/ui/card";
import {Label} from "@/shared/components/ui/label";
import {Input} from "@/shared/components/ui/input";
import {Button} from "@/shared/components/ui/button";
import {RouterLink} from "vue-router";
</script>

<template>
  <Card class="w-full max-w-sm">
    <CardHeader>
      <CardTitle class="text-2xl">
        Signup
      </CardTitle>
      <CardDescription>
        Enter your email below to signup.
      </CardDescription>
    </CardHeader>
    <CardContent class="grid gap-4">
      <div class="grid gap-2">
        <Label for="email">Email</Label>
        <Input id="email" type="email" placeholder="m@example.com" required/>
      </div>
      <div class="grid gap-2">
        <Label for="password">Password</Label>
        <Input id="password" type="password" required/>
      </div>
      <div class="grid gap-2">
        <Label for="password">Repeat Password</Label>
        <Input id="password" type="password" required/>
      </div>
    </CardContent>
    <CardFooter>
      <Button class="w-full" :as="RouterLink" :to="{ name: 'login' }" >
        Sign up
      </Button>
    </CardFooter>
  </Card>
</template>
