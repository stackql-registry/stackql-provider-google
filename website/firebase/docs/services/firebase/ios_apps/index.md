--- 
title: ios_apps
hide_title: false
hide_table_of_contents: false
keywords:
  - ios_apps
  - firebase
  - firebase
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the ios_apps resource in the firebase firebase service using SQL"
custom_edit_url: null
image: /img/stackql-firebase-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>ios_apps</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="ios_apps" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="firebase.firebase.ios_apps" /></td></tr>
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
    <td>The resource name of the IosApp, in the format: projects/PROJECT_IDENTIFIER /iosApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.iosApps#IosApp.FIELDS.app_id)).</td>
</tr>
<tr>
    <td><CopyableCode code="apiKeyId" /></td>
    <td><code>string</code></td>
    <td>The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `IosApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.iosApps/getConfig). If `api_key_id` is not set in requests to [`iosApps.Create`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.iosApps/create), then Firebase automatically associates an `api_key_id` with the `IosApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `IosApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.</td>
</tr>
<tr>
    <td><CopyableCode code="appId" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. The globally unique, Firebase-assigned identifier for the `IosApp`. This identifier should be treated as an opaque token, as the data format is not specified.</td>
</tr>
<tr>
    <td><CopyableCode code="appStoreId" /></td>
    <td><code>string</code></td>
    <td>The automatically generated Apple ID assigned to the iOS app by Apple in the iOS App Store.</td>
</tr>
<tr>
    <td><CopyableCode code="bundleId" /></td>
    <td><code>string</code></td>
    <td>Immutable. The canonical bundle ID of the iOS app as it would appear in the iOS AppStore.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The user-assigned display name for the `IosApp`.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. If the App has been removed from the Project, this is the timestamp of when the App is considered expired and will be permanently deleted. After this time, the App cannot be undeleted (that is, restored to the Project). This value is only provided if the App is in the `DELETED` state.</td>
</tr>
<tr>
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `IosApp`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the App. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="teamId" /></td>
    <td><code>string</code></td>
    <td>The Apple Developer Team ID associated with the App in the App Store.</td>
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
    <td>The resource name of the IosApp, in the format: projects/PROJECT_IDENTIFIER /iosApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [`ProjectNumber`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [`ProjectId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the `ProjectId`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [`appId`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.iosApps#IosApp.FIELDS.app_id)).</td>
</tr>
<tr>
    <td><CopyableCode code="apiKeyId" /></td>
    <td><code>string</code></td>
    <td>The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the `IosApp`. Be aware that this value is the UID of the API key, _not_ the [`keyString`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The `keyString` is the value that can be found in the App's [configuration artifact](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.iosApps/getConfig). If `api_key_id` is not set in requests to [`iosApps.Create`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.iosApps/create), then Firebase automatically associates an `api_key_id` with the `IosApp`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, `api_key_id` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated `IosApp`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.</td>
</tr>
<tr>
    <td><CopyableCode code="appId" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. The globally unique, Firebase-assigned identifier for the `IosApp`. This identifier should be treated as an opaque token, as the data format is not specified.</td>
</tr>
<tr>
    <td><CopyableCode code="appStoreId" /></td>
    <td><code>string</code></td>
    <td>The automatically generated Apple ID assigned to the iOS app by Apple in the iOS App Store.</td>
</tr>
<tr>
    <td><CopyableCode code="bundleId" /></td>
    <td><code>string</code></td>
    <td>Immutable. The canonical bundle ID of the iOS app as it would appear in the iOS AppStore.</td>
</tr>
<tr>
    <td><CopyableCode code="displayName" /></td>
    <td><code>string</code></td>
    <td>The user-assigned display name for the `IosApp`.</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about `etag` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. If the App has been removed from the Project, this is the timestamp of when the App is considered expired and will be permanently deleted. After this time, the App cannot be undeleted (that is, restored to the Project). This value is only provided if the App is in the `DELETED` state.</td>
</tr>
<tr>
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Output only. Immutable. A user-assigned unique identifier of the parent FirebaseProject for the `IosApp`.</td>
</tr>
<tr>
    <td><CopyableCode code="state" /></td>
    <td><code>string</code></td>
    <td>Output only. The lifecycle state of the App. (STATE_UNSPECIFIED, ACTIVE, DELETED)</td>
</tr>
<tr>
    <td><CopyableCode code="teamId" /></td>
    <td><code>string</code></td>
    <td>The Apple Developer Team ID associated with the App in the App Store.</td>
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
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-ios_apps_id"><code>ios_apps_id</code></a></td>
    <td></td>
    <td>Gets the specified IosApp.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td><a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-show_deleted"><code>show_deleted</code></a></td>
    <td>Lists each IosApp associated with the specified FirebaseProject. The elements are returned in no particular order, but will be a consistent view of the Apps when additional requests are made with a `pageToken`.</td>
</tr>
<tr>
    <td><a href="#create"><CopyableCode code="create" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a></td>
    <td></td>
    <td>Requests the creation of a new IosApp in the specified FirebaseProject. The result of this call is an `Operation` which can be used to track the provisioning process. The `Operation` is automatically deleted after completion, so there is no need to call `DeleteOperation`.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-ios_apps_id"><code>ios_apps_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates the attributes of the specified IosApp.</td>
</tr>
<tr>
    <td><a href="#remove"><CopyableCode code="remove" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-ios_apps_id"><code>ios_apps_id</code></a></td>
    <td></td>
    <td>Removes the specified IosApp from the FirebaseProject.</td>
</tr>
<tr>
    <td><a href="#undelete"><CopyableCode code="undelete" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-iosAppsId"><code>iosAppsId</code></a></td>
    <td></td>
    <td>Restores the specified IosApp to the FirebaseProject.</td>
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
<tr id="parameter-iosAppsId">
    <td><CopyableCode code="iosAppsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-ios_apps_id">
    <td><CopyableCode code="ios_apps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: iosAppsId)</td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projects_id">
    <td><CopyableCode code="projects_id" /></td>
    <td><code>string</code></td>
    <td> (wire: projectsId)</td>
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
<tr id="parameter-show_deleted">
    <td><CopyableCode code="show_deleted" /></td>
    <td><code>boolean</code></td>
    <td> (wire: showDeleted)</td>
</tr>
<tr id="parameter-update_mask">
    <td><CopyableCode code="update_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: updateMask)</td>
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

Gets the specified IosApp.

```sql
SELECT
name,
apiKeyId,
appId,
appStoreId,
bundleId,
displayName,
etag,
expireTime,
projectId,
state,
teamId
FROM firebase.firebase.ios_apps
WHERE projects_id = '{{ projects_id }}' -- required
AND ios_apps_id = '{{ ios_apps_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists each IosApp associated with the specified FirebaseProject. The elements are returned in no particular order, but will be a consistent view of the Apps when additional requests are made with a `pageToken`.

```sql
SELECT
name,
apiKeyId,
appId,
appStoreId,
bundleId,
displayName,
etag,
expireTime,
projectId,
state,
teamId
FROM firebase.firebase.ios_apps
WHERE projects_id = '{{ projects_id }}' -- required
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
AND show_deleted = '{{ show_deleted }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="create"
    values={[
        { label: 'create', value: 'create' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="create">

Requests the creation of a new IosApp in the specified FirebaseProject. The result of this call is an `Operation` which can be used to track the provisioning process. The `Operation` is automatically deleted after completion, so there is no need to call `DeleteOperation`.

```sql
INSERT INTO firebase.firebase.ios_apps (
data__apiKeyId,
data__appStoreId,
data__bundleId,
data__displayName,
data__etag,
data__name,
data__teamId,
projects_id
)
SELECT 
'{{ apiKeyId }}',
'{{ appStoreId }}',
'{{ bundleId }}',
'{{ displayName }}',
'{{ etag }}',
'{{ name }}',
'{{ teamId }}',
'{{ projects_id }}'
RETURNING
name,
done,
error,
metadata,
response
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: ios_apps
  props:
    - name: projects_id
      value: "{{ projects_id }}"
      description: Required parameter for the ios_apps resource.
    - name: apiKeyId
      value: "{{ apiKeyId }}"
      description: |
        The globally unique, Google-assigned identifier (UID) for the Firebase API key associated with the \`IosApp\`. Be aware that this value is the UID of the API key, _not_ the [\`keyString\`](https://cloud.google.com/api-keys/docs/reference/rest/v2/projects.locations.keys#Key.FIELDS.key_string) of the API key. The \`keyString\` is the value that can be found in the App's [configuration artifact](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.iosApps/getConfig). If \`api_key_id\` is not set in requests to [\`iosApps.Create\`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.iosApps/create), then Firebase automatically associates an \`api_key_id\` with the \`IosApp\`. This auto-associated key may be an existing valid key or, if no valid key exists, a new one will be provisioned. In patch requests, \`api_key_id\` cannot be set to an empty value, and the new UID must have no restrictions or only have restrictions that are valid for the associated \`IosApp\`. We recommend using the [Google Cloud Console](https://console.cloud.google.com/apis/credentials) to manage API keys.
    - name: appStoreId
      value: "{{ appStoreId }}"
      description: |
        The automatically generated Apple ID assigned to the iOS app by Apple in the iOS App Store.
    - name: bundleId
      value: "{{ bundleId }}"
      description: |
        Immutable. The canonical bundle ID of the iOS app as it would appear in the iOS AppStore.
    - name: displayName
      value: "{{ displayName }}"
      description: |
        The user-assigned display name for the \`IosApp\`.
    - name: etag
      value: "{{ etag }}"
      description: |
        This checksum is computed by the server based on the value of other fields, and it may be sent with update requests to ensure the client has an up-to-date value before proceeding. Learn more about \`etag\` in Google's [AIP-154 standard](https://google.aip.dev/154#declarative-friendly-resources). This etag is strongly validated.
    - name: name
      value: "{{ name }}"
      description: |
        The resource name of the IosApp, in the format: projects/PROJECT_IDENTIFIER /iosApps/APP_ID * PROJECT_IDENTIFIER: the parent Project's [\`ProjectNumber\`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_number) ***(recommended)*** or its [\`ProjectId\`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects#FirebaseProject.FIELDS.project_id). Learn more about using project identifiers in Google's [AIP 2510 standard](https://google.aip.dev/cloud/2510). Note that the value for PROJECT_IDENTIFIER in any response body will be the \`ProjectId\`. * APP_ID: the globally unique, Firebase-assigned identifier for the App (see [\`appId\`](https://firebase.google.com/docs/reference/firebase-management/rest/v1beta1/projects.iosApps#IosApp.FIELDS.app_id)).
    - name: teamId
      value: "{{ teamId }}"
      description: |
        The Apple Developer Team ID associated with the App in the App Store.
`}</CodeBlock>

</TabItem>
</Tabs>


## `UPDATE` examples

<Tabs
    defaultValue="patch"
    values={[
        { label: 'patch', value: 'patch' }
    ]}
>
<TabItem value="patch">

Updates the attributes of the specified IosApp.

```sql
UPDATE firebase.firebase.ios_apps
SET 
data__apiKeyId = '{{ apiKeyId }}',
data__appStoreId = '{{ appStoreId }}',
data__bundleId = '{{ bundleId }}',
data__displayName = '{{ displayName }}',
data__etag = '{{ etag }}',
data__name = '{{ name }}',
data__teamId = '{{ teamId }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND ios_apps_id = '{{ ios_apps_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
apiKeyId,
appId,
appStoreId,
bundleId,
displayName,
etag,
expireTime,
projectId,
state,
teamId;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="remove"
    values={[
        { label: 'remove', value: 'remove' }
    ]}
>
<TabItem value="remove">

Removes the specified IosApp from the FirebaseProject.

```sql
DELETE FROM firebase.firebase.ios_apps
WHERE projects_id = '{{ projects_id }}' --required
AND ios_apps_id = '{{ ios_apps_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="undelete"
    values={[
        { label: 'undelete', value: 'undelete' }
    ]}
>
<TabItem value="undelete">

Restores the specified IosApp to the FirebaseProject.

```sql
EXEC firebase.firebase.ios_apps.undelete 
@projectsId='{{ projectsId }}' --required, 
@iosAppsId='{{ iosAppsId }}' --required 
@@json=
'{
"etag": "{{ etag }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
</Tabs>
