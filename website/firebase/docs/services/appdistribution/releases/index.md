--- 
title: releases
hide_title: false
hide_table_of_contents: false
keywords:
  - releases
  - appdistribution
  - firebase
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the releases resource in the firebase appdistribution service using SQL"
custom_edit_url: null
image: /img/stackql-firebase-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>releases</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="releases" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="firebase.appdistribution.releases" /></td></tr>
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
    <td>The name of the release resource. Format: `projects/&#123;project_number&#125;/apps/&#123;app&#125;/releases/&#123;release&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="acceptedInvitationCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of testers with accepted invitations.</td>
</tr>
<tr>
    <td><CopyableCode code="androidPackageRegistrationState" /></td>
    <td><code>string</code></td>
    <td>Output only. Registration state of the Android package (BinaryType.APK). (ANDROID_PACKAGE_REGISTRATION_STATE_UNSPECIFIED, REGISTERED, NOT_REGISTERED, REGISTERED_WITH_ANOTHER_CERTIFICATE_FINGERPRINT)</td>
</tr>
<tr>
    <td><CopyableCode code="binaryDownloadUri" /></td>
    <td><code>string</code></td>
    <td>Output only. A signed link (which expires in one hour) to directly download the app binary (IPA/APK/AAB) file.</td>
</tr>
<tr>
    <td><CopyableCode code="binaryType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of binary. (BINARY_TYPE_UNSPECIFIED, IPA, APK, AAB)</td>
</tr>
<tr>
    <td><CopyableCode code="buildVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Build version of the release. For an Android release, the build version is the `versionCode`. For an iOS release, the build version is the `CFBundleVersion`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the release was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Display version of the release. For an Android release, the display version is the `versionName`. For an iOS release, the display version is the `CFBundleShortVersionString`.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the release will expire.</td>
</tr>
<tr>
    <td><CopyableCode code="feedbackCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of feedback reports left by testers.</td>
</tr>
<tr>
    <td><CopyableCode code="firebaseConsoleUri" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the Firebase console displaying a single release.</td>
</tr>
<tr>
    <td><CopyableCode code="installationCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of testers who have downloaded this release.</td>
</tr>
<tr>
    <td><CopyableCode code="openInvitationCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of testers who were invited (incl. expired invitations), but did not (yet) accept the invitation.</td>
</tr>
<tr>
    <td><CopyableCode code="releaseNotes" /></td>
    <td><code>object</code></td>
    <td>Notes about the release. (id: GoogleFirebaseAppdistroV1ReleaseNotes)</td>
</tr>
<tr>
    <td><CopyableCode code="testState" /></td>
    <td><code>string</code></td>
    <td>Output only. The overall state of tests run on this release (TEST_STATE_UNSPECIFIED, NO_TESTS_REQUESTED, IN_PROGRESS, PASSED, FAILED, INCONCLUSIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="testingUri" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the release in the tester web clip or Android app that lets testers (which were granted access to the app) view release notes and install the app onto their devices.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the release was last updated.</td>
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
    <td>The name of the release resource. Format: `projects/&#123;project_number&#125;/apps/&#123;app&#125;/releases/&#123;release&#125;`</td>
</tr>
<tr>
    <td><CopyableCode code="acceptedInvitationCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of testers with accepted invitations.</td>
</tr>
<tr>
    <td><CopyableCode code="androidPackageRegistrationState" /></td>
    <td><code>string</code></td>
    <td>Output only. Registration state of the Android package (BinaryType.APK). (ANDROID_PACKAGE_REGISTRATION_STATE_UNSPECIFIED, REGISTERED, NOT_REGISTERED, REGISTERED_WITH_ANOTHER_CERTIFICATE_FINGERPRINT)</td>
</tr>
<tr>
    <td><CopyableCode code="binaryDownloadUri" /></td>
    <td><code>string</code></td>
    <td>Output only. A signed link (which expires in one hour) to directly download the app binary (IPA/APK/AAB) file.</td>
</tr>
<tr>
    <td><CopyableCode code="binaryType" /></td>
    <td><code>string</code></td>
    <td>Output only. Type of binary. (BINARY_TYPE_UNSPECIFIED, IPA, APK, AAB)</td>
</tr>
<tr>
    <td><CopyableCode code="buildVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Build version of the release. For an Android release, the build version is the `versionCode`. For an iOS release, the build version is the `CFBundleVersion`.</td>
</tr>
<tr>
    <td><CopyableCode code="createTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the release was created.</td>
</tr>
<tr>
    <td><CopyableCode code="displayVersion" /></td>
    <td><code>string</code></td>
    <td>Output only. Display version of the release. For an Android release, the display version is the `versionName`. For an iOS release, the display version is the `CFBundleShortVersionString`.</td>
</tr>
<tr>
    <td><CopyableCode code="expireTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the release will expire.</td>
</tr>
<tr>
    <td><CopyableCode code="feedbackCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of feedback reports left by testers.</td>
</tr>
<tr>
    <td><CopyableCode code="firebaseConsoleUri" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the Firebase console displaying a single release.</td>
</tr>
<tr>
    <td><CopyableCode code="installationCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of testers who have downloaded this release.</td>
</tr>
<tr>
    <td><CopyableCode code="openInvitationCount" /></td>
    <td><code>integer (int32)</code></td>
    <td>Output only. Number of testers who were invited (incl. expired invitations), but did not (yet) accept the invitation.</td>
</tr>
<tr>
    <td><CopyableCode code="releaseNotes" /></td>
    <td><code>object</code></td>
    <td>Notes about the release. (id: GoogleFirebaseAppdistroV1ReleaseNotes)</td>
</tr>
<tr>
    <td><CopyableCode code="testState" /></td>
    <td><code>string</code></td>
    <td>Output only. The overall state of tests run on this release (TEST_STATE_UNSPECIFIED, NO_TESTS_REQUESTED, IN_PROGRESS, PASSED, FAILED, INCONCLUSIVE)</td>
</tr>
<tr>
    <td><CopyableCode code="testingUri" /></td>
    <td><code>string</code></td>
    <td>Output only. A link to the release in the tester web clip or Android app that lets testers (which were granted access to the app) view release notes and install the app onto their devices.</td>
</tr>
<tr>
    <td><CopyableCode code="updateTime" /></td>
    <td><code>string (google-datetime)</code></td>
    <td>Output only. The time the release was last updated.</td>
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
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a></td>
    <td></td>
    <td>Gets a release.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-order_by"><code>order_by</code></a>, <a href="#parameter-page_size"><code>page_size</code></a>, <a href="#parameter-page_token"><code>page_token</code></a></td>
    <td>Lists releases. By default, sorts by `createTime` in descending order.</td>
</tr>
<tr>
    <td><a href="#patch"><CopyableCode code="patch" /></a></td>
    <td><CopyableCode code="update" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a>, <a href="#parameter-releases_id"><code>releases_id</code></a></td>
    <td><a href="#parameter-update_mask"><code>update_mask</code></a></td>
    <td>Updates a release.</td>
</tr>
<tr>
    <td><a href="#batch_delete"><CopyableCode code="batch_delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-projects_id"><code>projects_id</code></a>, <a href="#parameter-apps_id"><code>apps_id</code></a></td>
    <td></td>
    <td>Deletes releases. A maximum of 100 releases can be deleted per request.</td>
</tr>
<tr>
    <td><a href="#distribute"><CopyableCode code="distribute" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-appsId"><code>appsId</code></a>, <a href="#parameter-releasesId"><code>releasesId</code></a></td>
    <td></td>
    <td>Distributes a release to testers. This call does the following: 1. Creates testers for the specified emails, if none exist. 2. Adds the testers and groups to the release. 3. Sends new testers an invitation email. 4. Sends existing testers a new release email. The request will fail with a `INVALID_ARGUMENT` if it contains a group that doesn't exist.</td>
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
<tr id="parameter-appsId">
    <td><CopyableCode code="appsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-apps_id">
    <td><CopyableCode code="apps_id" /></td>
    <td><code>string</code></td>
    <td> (wire: appsId)</td>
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
<tr id="parameter-releasesId">
    <td><CopyableCode code="releasesId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-releases_id">
    <td><CopyableCode code="releases_id" /></td>
    <td><code>string</code></td>
    <td> (wire: releasesId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-order_by">
    <td><CopyableCode code="order_by" /></td>
    <td><code>string</code></td>
    <td> (wire: orderBy)</td>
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

Gets a release.

```sql
SELECT
name,
acceptedInvitationCount,
androidPackageRegistrationState,
binaryDownloadUri,
binaryType,
buildVersion,
createTime,
displayVersion,
expireTime,
feedbackCount,
firebaseConsoleUri,
installationCount,
openInvitationCount,
releaseNotes,
testState,
testingUri,
updateTime
FROM firebase.appdistribution.releases
WHERE projects_id = '{{ projects_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND releases_id = '{{ releases_id }}' -- required
;
```
</TabItem>
<TabItem value="list">

Lists releases. By default, sorts by `createTime` in descending order.

```sql
SELECT
name,
acceptedInvitationCount,
androidPackageRegistrationState,
binaryDownloadUri,
binaryType,
buildVersion,
createTime,
displayVersion,
expireTime,
feedbackCount,
firebaseConsoleUri,
installationCount,
openInvitationCount,
releaseNotes,
testState,
testingUri,
updateTime
FROM firebase.appdistribution.releases
WHERE projects_id = '{{ projects_id }}' -- required
AND apps_id = '{{ apps_id }}' -- required
AND filter = '{{ filter }}'
AND order_by = '{{ order_by }}'
AND page_size = '{{ page_size }}'
AND page_token = '{{ page_token }}'
;
```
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

Updates a release.

```sql
UPDATE firebase.appdistribution.releases
SET 
data__name = '{{ name }}',
data__releaseNotes = '{{ releaseNotes }}'
WHERE 
projects_id = '{{ projects_id }}' --required
AND apps_id = '{{ apps_id }}' --required
AND releases_id = '{{ releases_id }}' --required
AND update_mask = '{{ update_mask}}'
RETURNING
name,
acceptedInvitationCount,
androidPackageRegistrationState,
binaryDownloadUri,
binaryType,
buildVersion,
createTime,
displayVersion,
expireTime,
feedbackCount,
firebaseConsoleUri,
installationCount,
openInvitationCount,
releaseNotes,
testState,
testingUri,
updateTime;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="batch_delete"
    values={[
        { label: 'batch_delete', value: 'batch_delete' }
    ]}
>
<TabItem value="batch_delete">

Deletes releases. A maximum of 100 releases can be deleted per request.

```sql
DELETE FROM firebase.appdistribution.releases
WHERE projects_id = '{{ projects_id }}' --required
AND apps_id = '{{ apps_id }}' --required
;
```
</TabItem>
</Tabs>


## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="distribute"
    values={[
        { label: 'distribute', value: 'distribute' }
    ]}
>
<TabItem value="distribute">

Distributes a release to testers. This call does the following: 1. Creates testers for the specified emails, if none exist. 2. Adds the testers and groups to the release. 3. Sends new testers an invitation email. 4. Sends existing testers a new release email. The request will fail with a `INVALID_ARGUMENT` if it contains a group that doesn't exist.

```sql
EXEC firebase.appdistribution.releases.distribute 
@projectsId='{{ projectsId }}' --required, 
@appsId='{{ appsId }}' --required, 
@releasesId='{{ releasesId }}' --required 
@@json=
'{
"groupAliases": "{{ groupAliases }}", 
"testerEmails": "{{ testerEmails }}"
}'
;
```
</TabItem>
</Tabs>
