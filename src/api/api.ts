/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** Body_create_period_api_periods_post */
export interface BodyCreatePeriodApiPeriodsPost {
  /**
   * Title
   * @minLength 1
   * @maxLength 100
   */
  title: string;
  /** Image */
  image: File | Blob;
  /** Video */
  video: File | Blob;
}

/** FeedCard */
export interface FeedCard {
  /** Id */
  id: number;
  /** Title */
  title: string;
  /** Description */
  description: string | null;
  /** Order Number */
  order_number: number | null;
  /** Days Count */
  days_count: number | null;
  /** Video Url */
  video_url: string;
  /** Likes Count */
  likes_count: number;
  /** Is Liked */
  is_liked: 0 | 1;
  /** Number */
  number: number;
  /** Size */
  size: number;
  /** Batch */
  batch: number;
  /** Description En */
  description_en?: string | null;
}

/** HTTPValidationError */
export interface HTTPValidationError {
  /** Detail */
  detail?: ValidationError[];
}

/** LikeIn */
export interface LikeIn {
  /** Like */
  like: 0 | 1;
}

/** LikeOut */
export interface LikeOut {
  /** Likes Count */
  likes_count: number;
}

/** PeriodDetail */
export interface PeriodDetail {
  /** Id */
  id: number;
  /** Title */
  title: string;
  /** Description */
  description: string | null;
  /** Order Number */
  order_number: number | null;
  /** Days Count */
  days_count: number | null;
  /** Image Url */
  image_url: string;
  /** Video Url */
  video_url: string;
  /** Description En */
  description_en?: string | null;
}

/** PeriodFeed */
export interface PeriodFeed {
  /** Id */
  id: number;
  /** Title */
  title: string;
  /** Description */
  description: string;
  /** Order Number */
  order_number: number;
  /** Days Count */
  days_count: number;
  /** Video Url */
  video_url: string;
  /** Likes Count */
  likes_count: number;
  /** Is Liked */
  is_liked: 0 | 1;
}

/** PeriodPage */
export interface PeriodPage {
  /** Items */
  items: PeriodTile[];
  /** Total */
  total: number;
  /** Page */
  page: number;
  /** Limit */
  limit: number;
  /** Pages */
  pages: number;
  /** Query Ms */
  query_ms: number;
}

/** PeriodPublish */
export interface PeriodPublish {
  /**
   * Description
   * @minLength 1
   * @maxLength 500
   */
  description: string;
  /**
   * Order Number
   * @min 1
   */
  order_number: number;
  /**
   * Days Count
   * @min 1
   * @max 366
   */
  days_count: number;
}

/** PeriodTile */
export interface PeriodTile {
  /** Id */
  id: number;
  /** Title */
  title: string;
  /** Days Count */
  days_count: number;
  /** Image Url */
  image_url: string;
  /** Likes Count */
  likes_count: number;
  /** Is Mine */
  is_mine: 0 | 1;
  /** Description En */
  description_en?: string | null;
}

/** UserCredentials */
export interface UserCredentials {
  /**
   * Login
   * @minLength 3
   * @maxLength 50
   */
  login: string;
  /**
   * Password
   * @minLength 6
   * @maxLength 64
   */
  password: string;
}

/** UserOut */
export interface UserOut {
  /** Id */
  id: number;
  /** Login */
  login: string;
}

/** ValidationError */
export interface ValidationError {
  /** Location */
  loc: (string | number)[];
  /** Message */
  msg: string;
  /** Error Type */
  type: string;
  /** Input */
  input?: any;
  /** Context */
  ctx?: object;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Periods Catalog API
 * @version 0.1.0
 *
 * Каталог отчётных периодов. Чтение доступно гостю. Методы создателя требуют сессии: сначала выполните POST /api/users/login.
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  api = {
    /**
     * @description Опубликованные периоды с фильтром по количеству дней и пагинацией. Размер страницы ограничен: limit не больше 100. В ответе есть время запроса к БД query_ms. Доступно гостю; для гостя is_mine всегда 0.
     *
     * @tags periods
     * @name ListPeriodsApiPeriodsGet
     * @summary Список периодов (пагинация)
     * @request GET:/api/periods
     */
    listPeriodsApiPeriodsGet: (
      query?: {
        /**
         * Min Days
         * Минимальное количество дней
         */
        min_days?: number | null;
        /**
         * Page
         * Номер страницы, с 1
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * Limit
         * Периодов на странице, не больше 100
         * @min 1
         * @max 100
         * @default 20
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<PeriodPage, HTTPValidationError>({
        path: `/api/periods`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Создаёт черновик: название, фото и видео. Автор берётся из сессии. Только для авторизованного.
     *
     * @tags periods
     * @name CreatePeriodApiPeriodsPost
     * @summary Добавить период (черновик)
     * @request POST:/api/periods
     * @secure
     */
    createPeriodApiPeriodsPost: (
      data: BodyCreatePeriodApiPeriodsPost,
      params: RequestParams = {},
    ) =>
      this.request<PeriodDetail, void | HTTPValidationError>({
        path: `/api/periods`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description С next=false возвращает период с этим id, с next=true следующий по порядку (по кругу). Доступно гостю.
     *
     * @tags periods
     * @name GetFeedApiPeriodsFeedPeriodIdGet
     * @summary Лента (период по id или следующий)
     * @request GET:/api/periods/feed/{period_id}
     */
    getFeedApiPeriodsFeedPeriodIdGet: (
      periodId: number | null,
      query?: {
        /**
         * Next
         * @default false
         */
        next?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<PeriodFeed, void | HTTPValidationError>({
        path: `/api/periods/feed/${periodId}`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Один период ленты. Доступно гостю; для гостя is_liked всегда 0.
     *
     * @tags periods
     * @name GetFeedApiPeriodsFeedGet
     * @summary Лента (первый период)
     * @request GET:/api/periods/feed
     */
    getFeedApiPeriodsFeedGet: (
      query?: {
        /** Period Id */
        period_id?: number | null;
        /**
         * Next
         * @default false
         */
        next?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<PeriodFeed, void | HTTPValidationError>({
        path: `/api/periods/feed`,
        method: "GET",
        query: query,
        format: "json",
        ...params,
      }),

    /**
     * @description Черновик текущего пользователя (не более одного). Только для авторизованного.
     *
     * @tags periods
     * @name GetDraftApiPeriodsDraftGet
     * @summary Получить черновик
     * @request GET:/api/periods/draft
     * @secure
     */
    getDraftApiPeriodsDraftGet: (params: RequestParams = {}) =>
      this.request<PeriodDetail, void>({
        path: `/api/periods/draft`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Заполняет описание, порядок и количество дней, переводит черновик в «опубликован». Только создатель.
     *
     * @tags periods
     * @name PublishPeriodApiPeriodsPeriodIdPut
     * @summary Опубликовать период
     * @request PUT:/api/periods/{period_id}
     * @secure
     */
    publishPeriodApiPeriodsPeriodIdPut: (
      periodId: number,
      data: PeriodPublish,
      params: RequestParams = {},
    ) =>
      this.request<PeriodDetail, void | HTTPValidationError>({
        path: `/api/periods/${periodId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Мягкое удаление своего периода (статус «удалён»). Только создатель.
     *
     * @tags periods
     * @name DeletePeriodApiPeriodsPeriodIdDelete
     * @summary Удалить период
     * @request DELETE:/api/periods/{period_id}
     * @secure
     */
    deletePeriodApiPeriodsPeriodIdDelete: (
      periodId: number,
      params: RequestParams = {},
    ) =>
      this.request<void, void | HTTPValidationError>({
        path: `/api/periods/${periodId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description like=1 поставить, 0 убрать. Повтор безопасен. Только для авторизованного.
     *
     * @tags periods
     * @name SetLikeApiPeriodsPeriodIdLikePost
     * @summary Поставить или убрать лайк
     * @request POST:/api/periods/{period_id}/like
     * @secure
     */
    setLikeApiPeriodsPeriodIdLikePost: (
      periodId: number,
      data: LikeIn,
      params: RequestParams = {},
    ) =>
      this.request<LikeOut, void | HTTPValidationError>({
        path: `/api/periods/${periodId}/like`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Создаёт пользователя. Логин должен быть свободен, пароль хранится только в виде хэша.
     *
     * @tags users
     * @name RegisterUserApiUsersPost
     * @summary Регистрация
     * @request POST:/api/users
     */
    registerUserApiUsersPost: (
      data: UserCredentials,
      params: RequestParams = {},
    ) =>
      this.request<UserOut, void | HTTPValidationError>({
        path: `/api/users`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Проверяет логин и пароль, создаёт сессию в Redis и выставляет HttpOnly-куку session_id.
     *
     * @tags users
     * @name LoginUserApiUsersLoginPost
     * @summary Аутентификация
     * @request POST:/api/users/login
     */
    loginUserApiUsersLoginPost: (
      data: UserCredentials,
      params: RequestParams = {},
    ) =>
      this.request<UserOut, void | HTTPValidationError>({
        path: `/api/users/login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Удаляет сессию из Redis и куку в браузере. Требуется авторизация.
     *
     * @tags users
     * @name LogoutUserApiUsersLogoutPost
     * @summary Деавторизация
     * @request POST:/api/users/logout
     * @secure
     */
    logoutUserApiUsersLogoutPost: (params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/api/users/logout`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * @description Вызывается при загрузке приложения. Если ленты в Redis нет, формирует 100 случайных неповторяющихся карточек; если есть, оставляет её. Возвращает текущую карточку.
     *
     * @tags feed
     * @name BuildFeedApiFeedPost
     * @summary Сформировать ленту
     * @request POST:/api/feed
     */
    buildFeedApiFeedPost: (params: RequestParams = {}) =>
      this.request<FeedCard, void>({
        path: `/api/feed`,
        method: "POST",
        format: "json",
        ...params,
      }),

    /**
     * @description Текущая карточка из ленты в Redis; номер number от 1 до 100.
     *
     * @tags feed
     * @name CurrentCardApiFeedCurrentGet
     * @summary Текущая карточка ленты
     * @request GET:/api/feed/current
     */
    currentCardApiFeedCurrentGet: (params: RequestParams = {}) =>
      this.request<FeedCard, void>({
        path: `/api/feed/current`,
        method: "GET",
        format: "json",
        ...params,
      }),

    /**
     * @description Переходит к следующей карточке. После сотой формируется новая сотня случайных карточек.
     *
     * @tags feed
     * @name NextCardApiFeedNextPost
     * @summary Следующая карточка ленты
     * @request POST:/api/feed/next
     */
    nextCardApiFeedNextPost: (params: RequestParams = {}) =>
      this.request<FeedCard, void>({
        path: `/api/feed/next`,
        method: "POST",
        format: "json",
        ...params,
      }),
  };
}
