--- 
title: accounts
hide_title: false
hide_table_of_contents: false
keywords:
  - accounts
  - cloudcommerceprocurement
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the accounts resource in the google cloudcommerceprocurement service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>accounts</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="accounts" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.cloudcommerceprocurement.accounts" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the account. Account names have the form `accounts/&#123;account_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="approvals" /></td>
    <td><code>array</code></td>
    <td>Output only. The approvals for this account. These approvals are used to track actions that are permitted or have been completed by a customer within the context of the provider. This might include a sign up flow or a provisioning step, for example, that the provider can admit to having happened.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="inputProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. The custom properties that were collected from the user to create this account.</td>
</tr>
<tr>
    <td><CopyableCode code="provider" /></td>
    <td><code>string</code></td>
    <td>Output only. The identifier of the service provider that this account was created against. Each service provider is assigned a unique provider value when they onboard with Cloud Commerce platform.</td>
</tr>
<tr>
    <td><CopyableCode code="resellerParentBillingAccount" /></td>
    <td><code>string</code></td>
    <td>Output only. The reseller parent billing account of the account's corresponding billing account, applicable only when the corresponding billing account is a subaccount of a reseller. Included in responses only for view: ACCOUNT_VIEW_FULL. Format: billingAccounts/&#123;billing_account_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the account. This is used to decide whether the customer is in good standing with the provider and is able to make purchases. An account might not be able to make a purchase if the billing account is suspended, for example. (ACCOUNT_STATE_UNSPECIFIED, ACCOUNT_ACTIVATION_REQUESTED, ACCOUNT_ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="name" /></td>
    <td><code>string</code></td>
    <td>Output only. The resource name of the account. Account names have the form `accounts/&#123;account_id&#125;`.</td>
</tr>
<tr>
    <td><CopyableCode code="approvals" /></td>
    <td><code>array</code></td>
    <td>Output only. The approvals for this account. These approvals are used to track actions that are permitted or have been completed by a customer within the context of the provider. This might include a sign up flow or a provisioning step, for example, that the provider can admit to having happened.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The creation timestamp.</td>
</tr>
<tr>
    <td><CopyableCode code="inputProperties" /></td>
    <td><code>object</code></td>
    <td>Output only. The custom properties that were collected from the user to create this account.</td>
</tr>
<tr>
    <td><CopyableCode code="provider" /></td>
    <td><code>string</code></td>
    <td>Output only. The identifier of the service provider that this account was created against. Each service provider is assigned a unique provider value when they onboard with Cloud Commerce platform.</td>
</tr>
<tr>
    <td><CopyableCode code="resellerParentBillingAccount" /></td>
    <td><code>string</code></td>
    <td>Output only. The reseller parent billing account of the account's corresponding billing account, applicable only when the corresponding billing account is a subaccount of a reseller. Included in responses only for view: ACCOUNT_VIEW_FULL. Format: billingAccounts/&#123;billing_account_id&#125;</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The state of the account. This is used to decide whether the customer is in good standing with the provider and is able to make purchases. An account might not be able to make a purchase if the billing account is suspended, for example. (ACCOUNT_STATE_UNSPECIFIED, ACCOUNT_ACTIVATION_REQUESTED, ACCOUNT_ACTIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The last update timestamp.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-providers_id"><code>providers_id</code></a>, <a href="#parameter-accounts_id"><code>accounts_id</code></a></td>
    <td><a href="#parameter-view"><code>view</code></a></td>
    <td>Gets a requested Account resource.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-providers_id"><code>providers_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists Accounts that the provider has access to.</td>
</tr>
<tr>
    <td><a href="#approve"><CopyableCode code="approve" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-providersId"><code>providersId</code></a>, <a href="#parameter-accountsId"><code>accountsId</code></a></td>
    <td></td>
    <td>Grants an approval on an Account.</td>
</tr>
<tr>
    <td><a href="#reject"><CopyableCode code="reject" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-providersId"><code>providersId</code></a>, <a href="#parameter-accountsId"><code>accountsId</code></a></td>
    <td></td>
    <td>Rejects an approval on an Account.</td>
</tr>
<tr>
    <td><a href="#reset"><CopyableCode code="reset" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-providersId"><code>providersId</code></a>, <a href="#parameter-accountsId"><code>accountsId</code></a></td>
    <td></td>
    <td>Resets an Account and cancels all associated Entitlements. Partner can only reset accounts they own rather than customer accounts.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-accountsId">
    <td><CopyableCode code="accountsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-accounts_id">
    <td><CopyableCode code="accounts_id" /></td>
    <td><code>string</code></td>
    <td> (wire: accountsId)</td>
</tr>
<tr id="parameter-providersId">
    <td><CopyableCode code="providersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-providers_id">
    <td><CopyableCode code="providers_id" /></td>
    <td><code>string</code></td>
    <td> (wire: providersId)</td>
</tr>
<tr id="parameter-page_size">
    <td><CopyableCode code="page_size" /></td>
    <td><code>integer (int32)</code></td>
    <td> (wire: pageSize)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-view">
    <td><CopyableCode code="view" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets a requested Account resource.

```sql
SELECT
name,
approvals,
createTime,
inputProperties,
provider,
resellerParentBillingAccount,
state,
updateTime
FROM google.cloudcommerceprocurement.accounts
WHERE providers_id = '{{ providers_id }}' -- required
AND accounts_id = '{{ accounts_id }}' -- required
AND view = '{{ view }}'
;
```
</TabItem>
<TabItem value="list">

Lists Accounts that the provider has access to.

```sql
SELECT
name,
approvals,
createTime,
inputProperties,
provider,
resellerParentBillingAccount,
state,
updateTime
FROM google.cloudcommerceprocurement.accounts
WHERE providers_id = '{{ providers_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="approve"
    values={[
        { label: 'approve', value: 'approve' },
        { label: 'reject', value: 'reject' },
        { label: 'reset', value: 'reset' }
    ]}
>
<TabItem value="approve">

Grants an approval on an Account.

```sql
EXEC google.cloudcommerceprocurement.accounts.approve 
@providersId='{{ providersId }}' --required, 
@accountsId='{{ accountsId }}' --required 
@@json=
'{
"approvalName": "{{ approvalName }}", 
"properties": "{{ properties }}", 
"reason": "{{ reason }}"
}'
;
```
</TabItem>
<TabItem value="reject">

Rejects an approval on an Account.

```sql
EXEC google.cloudcommerceprocurement.accounts.reject 
@providersId='{{ providersId }}' --required, 
@accountsId='{{ accountsId }}' --required 
@@json=
'{
"approvalName": "{{ approvalName }}", 
"reason": "{{ reason }}"
}'
;
```
</TabItem>
<TabItem value="reset">

Resets an Account and cancels all associated Entitlements. Partner can only reset accounts they own rather than customer accounts.

```sql
EXEC google.cloudcommerceprocurement.accounts.reset 
@providersId='{{ providersId }}' --required, 
@accountsId='{{ accountsId }}' --required
;
```
</TabItem>
</Tabs>
