import CreateChatView from "../pages/chatPage";
import CreateFormLogin from "../pages/loginPage";

export type Route = {
  path: string;
  component: HTMLElement;
};

export async function fetchRoutes(): Promise<Route[]> {
  return [
    {
      path: '',
      component: await new CreateFormLogin().render(),
    },
    {
      path: 'chatpage',
      component: await new CreateChatView().render(),
    },
  ];
}

export interface UserResponse {
  type: string;
  payload: {
    users: string[];
  };
}